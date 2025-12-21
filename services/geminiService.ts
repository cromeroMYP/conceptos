import { GoogleGenAI, Type } from "@google/genai";
import { LessonPlan, PlannerFormData, AssessmentFormData, AssessmentResult, TeacherQuizResponse, TeacherQuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLessonPlan = async (data: PlannerFormData): Promise<LessonPlan> => {
  const prompt = `
    Act as an expert pedagogical consultant in Concept-Based Learning (Lynn Erickson and Lois Lanning model).
    Design a lesson structure for a ${data.duration}-minute session for students aged ${data.age} in the subject of ${data.subject} on the unit/topic "${data.unit}".
    
    The goal is to shift thinking from factual to conceptual levels.
    
    You must generate:
    1. A Creative Title.
    2. A Macro-concept (Broad concept, e.g., Systems, Change, Power).
    3. Micro-concepts (Subject-specific concepts).
    4. A Generalization (The "Big Idea" or Enduring Understanding that connects concepts).
    5. Guiding Questions divided into Factual, Conceptual, and Debatable.
    6. A learning sequence based on the inquiry cycle (Engage, Focus, Investigate, Generalize, Transfer), ensuring times sum up to ${data.duration} minutes.
    7. An authentic assessment idea.
    
    ALL CONTENT MUST BE IN ENGLISH.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          macroConcept: { type: Type.STRING },
          microConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
          generalization: { type: Type.STRING },
          guidingQuestions: {
            type: Type.OBJECT,
            properties: {
              factual: { type: Type.ARRAY, items: { type: Type.STRING } },
              conceptual: { type: Type.ARRAY, items: { type: Type.STRING } },
              debatable: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["factual", "conceptual", "debatable"]
          },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phase: { type: Type.STRING },
                activity: { type: Type.STRING },
                purpose: { type: Type.STRING },
                time: { type: Type.STRING }
              },
              required: ["phase", "activity", "purpose", "time"]
            }
          },
          assessmentIdea: { type: Type.STRING }
        },
        required: ["title", "macroConcept", "microConcepts", "generalization", "guidingQuestions", "activities", "assessmentIdea"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");

  try {
    return JSON.parse(text) as LessonPlan;
  } catch (e) {
    console.error("Error parsing JSON", e);
    throw new Error("Error processing the generated lesson plan.");
  }
};

export const generateAssessment = async (data: AssessmentFormData): Promise<AssessmentResult> => {
  const prompt = `
    Create a rigorous Formative Assessment based on Concept-Based Learning (Erickson/Lanning/IB).
    
    CONTEXT:
    - Students: ${data.age}
    - Subject: ${data.subject}
    - Unit/Topic: ${data.unit}

    ASSESSMENT STRUCTURE:
    Generate exactly:
    - ${data.multipleChoiceCount} Multiple Choice questions (with 4 options).
    - ${data.openEndedCount} Open Ended questions.
    
    PEDAGOGICAL OBJECTIVE:
    Evaluate deep understanding and transfer, not just rote memory.
    - Tag each question as Factual or Conceptual focus.
    - Provide a clear answer key or rubric.
    
    ALL CONTENT MUST BE IN ENGLISH.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          instructions: { type: Type.STRING },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                type: { type: Type.STRING, enum: ['multiple-choice', 'open-ended'] },
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctOptionIndex: { type: Type.INTEGER },
                answerKeyOrRubric: { type: Type.STRING },
                conceptFocus: { type: Type.STRING, enum: ['factual', 'conceptual'] }
              },
              required: ["id", "type", "question", "answerKeyOrRubric", "conceptFocus"]
            }
          }
        },
        required: ["title", "instructions", "questions"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");

  try {
    return JSON.parse(text) as AssessmentResult;
  } catch (e) {
    console.error("Error parsing JSON", e);
    throw new Error("Error processing the generated assessment.");
  }
};

export const generateTeacherQuiz = async (questionCount: number): Promise<TeacherQuizQuestion[]> => {
  const prompt = `
    Generate a multiple-choice quiz with ${questionCount} questions designed to evaluate and train TEACHERS in "Concept-Based Learning" (Erickson, Lanning, IB MYP).
    
    Questions should cover:
    1. Key Definitions (Synergy, Macro vs Micro, Generalizations).
    2. Classroom Scenarios (How to respond conceptually).
    3. Curriculum Design (Writing strong generalizations).

    ALL CONTENT MUST BE IN ENGLISH.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                category: { type: Type.STRING },
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctOptionIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING }
              },
              required: ["id", "question", "options", "correctOptionIndex", "explanation", "category"]
            }
          }
        },
        required: ["questions"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");

  try {
    const data = JSON.parse(text) as TeacherQuizResponse;
    return data.questions;
  } catch (e) {
    console.error("Error parsing JSON", e);
    throw new Error("Error processing the teacher quiz.");
  }
};