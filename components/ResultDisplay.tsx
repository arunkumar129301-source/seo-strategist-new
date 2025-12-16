import React from 'react';
import { Copy, Check, FileJson } from 'lucide-react';

interface ResultDisplayProps {
  result: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="bg-green-100 p-2 rounded-lg">
                <FileJson size={20} className="text-green-600" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">SEO Strategy Report</h2>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            copied 
              ? 'bg-green-100 text-green-700' 
              : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
          }`}
        >
          {copied ? (
            <>
              <Check size={16} /> Copied
            </>
          ) : (
            <>
              <Copy size={16} /> Copy All
            </>
          )}
        </button>
      </div>
      
      <div className="p-0 overflow-auto flex-grow bg-slate-50/50">
        <div className="w-full h-full p-6 font-mono text-sm text-slate-700 whitespace-pre-wrap leading-relaxed select-text">
            {result}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
