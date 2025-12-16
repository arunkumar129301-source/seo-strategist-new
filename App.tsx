import React, { useState } from 'react';
import { Rocket, AlertCircle } from 'lucide-react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { generateSEOReport } from './services/geminiService';
import { SEOInputData, GenerationState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    result: null,
    error: null,
  });

  const handleFormSubmit = async (data: SEOInputData) => {
    setState({ isLoading: true, result: null, error: null });
    try {
      const result = await generateSEOReport(data);
      setState({ isLoading: false, result, error: null });
    } catch (err: any) {
      setState({ 
        isLoading: false, 
        result: null, 
        error: err.message || "An unexpected error occurred." 
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <Rocket size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              SEO Strategist <span className="text-indigo-600">Pro</span>
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            Powered by Gemini 2.5 Flash
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Input Form */}
          <div className="w-full">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Content Details</h2>
              <p className="text-slate-600">Enter your blog details below to generate a comprehensive SEO strategy.</p>
            </div>
            <InputForm onSubmit={handleFormSubmit} isLoading={state.isLoading} />
          </div>

          {/* Right Column: Output / Placeholder */}
          <div className="lg:sticky lg:top-24 w-full h-[calc(100vh-8rem)] flex flex-col">
             <div className="mb-4">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Optimization Report</h2>
              <p className="text-slate-600">Your generated metadata, links, and schema will appear here.</p>
            </div>
            
            {state.error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-fadeIn">
                <AlertCircle className="flex-shrink-0 mt-0.5" size={20} />
                <p>{state.error}</p>
              </div>
            )}

            {!state.result && !state.isLoading && !state.error && (
              <div className="flex-grow bg-white rounded-xl shadow-sm border border-slate-200 border-dashed flex items-center justify-center p-8 text-center">
                <div className="max-w-sm">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Rocket size={32} className="text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Ready to Optimize</h3>
                  <p className="text-slate-500">
                    Fill out the form on the left and click "Generate SEO Report" to see the magic happen.
                  </p>
                </div>
              </div>
            )}

            {state.isLoading && (
               <div className="flex-grow bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="relative w-16 h-16">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-100 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <div className="space-y-1">
                      <p className="text-lg font-semibold text-slate-800">Analyzing Content</p>
                      <p className="text-slate-500 text-sm">Identifying topics, generating keywords, and formatting schema...</p>
                  </div>
               </div>
            )}

            {state.result && (
              <ResultDisplay result={state.result} />
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
