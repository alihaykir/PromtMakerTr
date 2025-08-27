
import React, { useState, useCallback } from 'react';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';

interface GeneratedPromptProps {
  prompt: string;
}

const GeneratedPrompt: React.FC<GeneratedPromptProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [prompt]);

  return (
    <div className="relative bg-gray-800 border border-gray-700 rounded-xl p-6">
      <p className="text-lg text-gray-200 whitespace-pre-wrap font-mono">{prompt}</p>
      <button
        onClick={handleCopy}
        className={`
          absolute top-4 right-4 p-2 rounded-lg transition-colors duration-200
          ${copied 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
          }
        `}
        aria-label={copied ? 'Kopyalandı' : 'Kopyala'}
      >
        {copied ? <CheckIcon className="w-5 h-5" /> : <ClipboardIcon className="w-5 h-5" />}
      </button>
    </div>
  );
};

export default GeneratedPrompt;
