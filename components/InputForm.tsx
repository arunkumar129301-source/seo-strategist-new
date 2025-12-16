import React, { useState, useCallback } from 'react';
import { Plus, Trash2, Link as LinkIcon, FileText, Image as ImageIcon, Type, Sparkles } from 'lucide-react';
import { SEOInputData, ExistingPage } from '../types';

interface InputFormProps {
  onSubmit: (data: SEOInputData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [blogTitle, setBlogTitle] = useState('');
  const [bannerImageDesc, setBannerImageDesc] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [existingPages, setExistingPages] = useState<ExistingPage[]>([
    { id: '1', url: '', topic: '' }
  ]);

  const handleAddPage = () => {
    setExistingPages(prev => [
      ...prev,
      { id: Date.now().toString(), url: '', topic: '' }
    ]);
  };

  const handleRemovePage = (id: string) => {
    setExistingPages(prev => prev.filter(page => page.id !== id));
  };

  const handlePageChange = (id: string, field: 'url' | 'topic', value: string) => {
    setExistingPages(prev => prev.map(page => 
      page.id === id ? { ...page, [field]: value } : page
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Filter out empty existing pages before sending
    const validPages = existingPages.filter(p => p.url.trim() !== '' && p.topic.trim() !== '');
    
    onSubmit({
      blogTitle,
      bannerImageDesc,
      blogContent,
      existingPages: validPages
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      
      {/* Blog Title */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Type size={16} className="text-indigo-600" />
          Blog Title
        </label>
        <input
          type="text"
          value={blogTitle}
          onChange={(e) => setBlogTitle(e.target.value)}
          placeholder="e.g., 10 Tips for Better SEO in 2024"
          required
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
        />
      </div>

      {/* Banner Image Description */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <ImageIcon size={16} className="text-indigo-600" />
          Banner Image Description
        </label>
        <input
          type="text"
          value={bannerImageDesc}
          onChange={(e) => setBannerImageDesc(e.target.value)}
          placeholder="e.g., A person working on a laptop with charts in the background"
          required
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
        />
      </div>

      {/* Existing Pages */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <LinkIcon size={16} className="text-indigo-600" />
          Existing Pages for Interlinking
        </label>
        <div className="space-y-3">
          {existingPages.map((page, index) => (
            <div key={page.id} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={page.url}
                onChange={(e) => handlePageChange(page.id, 'url', e.target.value)}
                placeholder="Page URL (e.g., /services/seo)"
                className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none text-sm"
              />
              <input
                type="text"
                value={page.topic}
                onChange={(e) => handlePageChange(page.id, 'topic', e.target.value)}
                placeholder="Page Topic (e.g., SEO Services)"
                className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none text-sm"
              />
              <button
                type="button"
                onClick={() => handleRemovePage(page.id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Remove page"
                disabled={existingPages.length === 1 && index === 0}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={handleAddPage}
          className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium px-2 py-1 rounded hover:bg-indigo-50 transition-colors"
        >
          <Plus size={16} /> Add another existing page
        </button>
      </div>

      {/* Blog Content */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FileText size={16} className="text-indigo-600" />
          Full Blog Content
        </label>
        <textarea
          value={blogContent}
          onChange={(e) => setBlogContent(e.target.value)}
          placeholder="Paste your full blog article content here..."
          required
          rows={12}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-y font-mono text-sm"
        />
      </div>

      {/* Sticky Action Button */}
      <div className="sticky bottom-4 z-10">
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold text-lg shadow-xl transform transition-all 
            ${isLoading 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-2xl active:translate-y-0'
            }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Content...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate SEO Report
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
