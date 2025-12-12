import React, { useState } from 'react';
import { TRANSLATIONS, MOCK_COURSES } from '../constants';
import { Language, Course } from '../types';
import { Sparkles, Users, Book, ArrowRight } from 'lucide-react';
import { generateAIContent } from '../services/geminiService';

interface CoursesProps {
  lang: Language;
}

const Courses: React.FC<CoursesProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [courses] = useState<Course[]>(MOCK_COURSES);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);

  const handleGenerateIdea = async () => {
    setIsGenerating(true);
    const prompt = "Generate a comprehensive syllabus outline for a new modern 'Artificial Intelligence for Kids' course.";
    const result = await generateAIContent(prompt, lang);
    setGeneratedContent(result);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">{t.courses}</h2>
        <button 
          onClick={handleGenerateIdea}
          disabled={isGenerating}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-indigo-200 disabled:opacity-70"
        >
          <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          {isGenerating ? t.generating : t.generateCourse}
        </button>
      </div>

      {generatedContent && (
        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-24 h-24 text-indigo-600" />
          </div>
          <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            AI Generated Concept
          </h3>
          <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-line">
            {generatedContent}
          </div>
          <button 
            onClick={() => setGeneratedContent(null)}
            className="mt-4 text-xs font-medium text-indigo-600 hover:text-indigo-800"
          >
            Close
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-3 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Book className="w-6 h-6" />
              </div>
              <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-2 py-1 rounded-full">
                Active
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 mb-2">{course.title}</h3>
            <p className="text-slate-500 text-sm mb-4 line-clamp-2">{course.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Users className="w-4 h-4" />
                <span>{course.studentsCount} Students</span>
              </div>
              <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1">
                Details <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
