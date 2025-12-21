import React, { useState } from 'react';
import { generateAssessment } from '../services/geminiService';
import { AssessmentFormData, AssessmentResult } from '../types';
import { Button } from './Button';
import { Sparkles, FileDown, Eye, EyeOff, ClipboardList, CheckCircle2, HelpCircle } from 'lucide-react';

export const AssessmentView: React.FC = () => {
  const [formData, setFormData] = useState<AssessmentFormData>({
    age: '',
    subject: '',
    unit: '',
    multipleChoiceCount: 3,
    openEndedCount: 2
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.age || !formData.subject || !formData.unit) return;
    
    if (formData.multipleChoiceCount === 0 && formData.openEndedCount === 0) {
        setError("Please request at least one question.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setShowAnswers(false);

    try {
      const data = await generateAssessment(formData);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Error generating assessment.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'number' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const downloadDoc = () => {
    if (!result) return;

    const questionsHtml = result.questions.map((q, i) => {
      let qContent = `<p style="margin-bottom: 5px;"><strong>${i + 1}. ${q.question}</strong> <span style="font-size: 9pt; color: #666;">[${q.conceptFocus.toUpperCase()}]</span></p>`;
      
      if (q.type === 'multiple-choice' && q.options) {
        qContent += `<ul style="list-style-type: none; margin-left: 20px;">${q.options.map((opt, idx) => `<li>${String.fromCharCode(97 + idx)}) ${opt}</li>`).join('')}</ul>`;
      } else {
        qContent += `<p style="margin-top: 10px;">__________________________________________________________________________________<br><br>__________________________________________________________________________________</p>`;
      }
      return `<div class="question">${qContent}</div>`;
    }).join('<br>');

    const content = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset="utf-8"><style>body { font-family: Calibri, sans-serif; }</style></head>
      <body>
        <h1>${result.title}</h1>
        <p><strong>Subject:</strong> ${formData.subject} | <strong>Topic:</strong> ${formData.unit}</p>
        <p><em>${result.instructions}</em></p>
        <hr>
        ${questionsHtml}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Assessment_${formData.unit.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-indigo-300 mb-4">
          Formative Assessment Generator
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Create assessment instruments aligned with conceptual thinking.
        </p>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-2xl border border-slate-800">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">Students' Age</label>
              <input name="age" value={formData.age} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-teal-500 outline-none transition-all" placeholder="e.g., 14-15 years" required />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">Subject</label>
              <input name="subject" value={formData.subject} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-teal-500 outline-none transition-all" placeholder="e.g., Biology" required />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">Unit or Topic</label>
            <input name="unit" value={formData.unit} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-teal-500 outline-none transition-all" placeholder="e.g., Genetics and Heredity" required />
          </div>

          <div className="grid md:grid-cols-2 gap-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
            <div className="space-y-2">
               <label className="block text-sm font-medium text-teal-300 flex items-center gap-2"><ClipboardList className="w-4 h-4" /> Multiple Choice Questions</label>
               <input type="number" min="0" max="20" name="multipleChoiceCount" value={formData.multipleChoiceCount} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-600 text-slate-100" />
            </div>
            <div className="space-y-2">
               <label className="block text-sm font-medium text-indigo-300 flex items-center gap-2"><HelpCircle className="w-4 h-4" /> Open Ended Questions</label>
               <input type="number" min="0" max="10" name="openEndedCount" value={formData.openEndedCount} onChange={handleChange} className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-600 text-slate-100" />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button type="submit" isLoading={isLoading} icon={<Sparkles className="w-5 h-5" />} className="w-full md:w-auto bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500">
              Generate Assessment
            </Button>
          </div>
        </form>
      </div>

      {result && (
        <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-800 animate-fade-in">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 border-b border-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-100">{result.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{result.instructions}</p>
            </div>
            <Button onClick={downloadDoc} variant="secondary" icon={<FileDown className="w-4 h-4" />}>
              Download .doc
            </Button>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {result.questions.map((q, i) => (
              <div key={i} className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50 hover:border-slate-600 transition-colors">
                 <h4 className="text-lg font-medium text-slate-200 mb-2">{i + 1}. {q.question}</h4>
                 <span className={`inline-block mb-4 text-xs px-2 py-0.5 rounded border ${q.conceptFocus === 'factual' ? 'bg-blue-900/20 text-blue-300 border-blue-800' : 'bg-purple-900/20 text-purple-300 border-purple-800'}`}>
                   Focus: {q.conceptFocus === 'factual' ? 'Factual' : 'Conceptual'}
                 </span>

                {q.type === 'multiple-choice' && q.options && (
                  <div className="space-y-2 mb-4">
                    {q.options.map((opt, idx) => (
                      <div key={idx} className={`p-3 rounded-lg border text-sm ${showAnswers && idx === q.correctOptionIndex ? 'bg-green-900/20 border-green-700 text-green-200' : 'bg-slate-900/50 border-slate-700 text-slate-400'}`}>
                        {String.fromCharCode(97 + idx)}) {opt}
                      </div>
                    ))}
                  </div>
                )}
                {showAnswers && (
                  <div className="mt-4 p-4 bg-indigo-900/20 rounded-lg border-l-4 border-indigo-500 text-sm text-indigo-200">
                    <strong>Feedback/Rubric:</strong> {q.answerKeyOrRubric}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="p-6 bg-slate-950 flex justify-center border-t border-slate-800">
             <Button variant="outline" onClick={() => setShowAnswers(!showAnswers)} icon={showAnswers ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}>
               {showAnswers ? 'Hide Answer Key' : 'Show Answer Key'}
             </Button>
          </div>
        </div>
      )}
    </div>
  );
};