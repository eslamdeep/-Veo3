
import React, { useState, useEffect } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';
import { RegenerateIcon } from './icons/RegenerateIcon';
import { InfoIcon } from './icons/InfoIcon';
import { EditIcon } from './icons/EditIcon';

interface GeneratedPromptDisplayProps {
  veoPrompt: string;
  imagePrompt: string;
  onRegenerateDialogue: () => void;
  isRegenerating: boolean;
  onUpdateVeoPrompt: (newPrompt: string) => void;
}

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 rounded-md bg-gray-700/50 hover:bg-gray-600/70 transition-colors duration-200 text-gray-300 hover:text-white"
      aria-label="Copy prompt"
    >
      {copied ? <CheckIcon /> : <ClipboardIcon />}
    </button>
  );
};

const PromptCard: React.FC<{ title: string; prompt: string; }> = ({ title, prompt }) => (
    <div className="bg-gray-800/60 rounded-xl border border-gray-700 shadow-lg">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-teal-300">{title}</h3>
        </div>
        <div className="relative p-4">
            <pre className="text-gray-300 whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">
                {prompt}
            </pre>
            <CopyButton textToCopy={prompt} />
        </div>
    </div>
);


export const GeneratedPromptDisplay: React.FC<GeneratedPromptDisplayProps> = ({
  veoPrompt,
  imagePrompt,
  onRegenerateDialogue,
  isRegenerating,
  onUpdateVeoPrompt,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedVeoPrompt, setEditedVeoPrompt] = useState(veoPrompt);

  useEffect(() => {
    setEditedVeoPrompt(veoPrompt);
    // Exit editing mode if the core prompt changes (e.g., user selects from history)
    setIsEditing(false);
  }, [veoPrompt]);

  const handleSave = () => {
    onUpdateVeoPrompt(editedVeoPrompt);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedVeoPrompt(veoPrompt);
    setIsEditing(false);
  };


  return (
    <div className="space-y-8 animate-fade-in">
        <div className="flex items-start p-4 rounded-lg bg-teal-900/30 border border-teal-800 text-teal-300">
          <div className="flex-shrink-0 mr-3 mt-1">
             <InfoIcon />
          </div>
          <p className="text-sm">
             تم إنشاء نصين: نص فيديو مفصل لنموذج Veo، ونص صورة للمعاينة. استخدم زر "إعادة إنشاء الحوار" للحصول على نسخة جديدة من الحوار داخل نص Veo.
          </p>
        </div>

        <div className="bg-gray-800/60 rounded-xl border border-gray-700 shadow-lg">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-teal-300">نص فيديو Veo (8 ثوانٍ)</h3>
                {!isEditing && (
                    <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white bg-gray-700/60 hover:bg-gray-700 px-3 py-1.5 rounded-md transition-colors">
                        <EditIcon />
                        <span>تعديل</span>
                    </button>
                )}
            </div>
            <div className="relative p-4">
                {isEditing ? (
                    <textarea
                        value={editedVeoPrompt}
                        onChange={(e) => setEditedVeoPrompt(e.target.value)}
                        className="w-full h-48 bg-gray-900 border border-gray-600 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 placeholder-gray-500 font-mono text-sm leading-relaxed"
                        aria-label="Edit Veo Prompt"
                    />
                ) : (
                    <>
                        <pre className="text-gray-300 whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">
                            {veoPrompt}
                        </pre>
                        <CopyButton textToCopy={veoPrompt} />
                    </>
                )}
            </div>
            {isEditing && (
                <div className="p-4 border-t border-gray-700/50 flex justify-end gap-3 bg-gray-800/40 rounded-b-xl">
                    <button
                        onClick={handleCancel}
                        className="font-semibold py-2 px-4 rounded-lg transition-colors duration-200 bg-gray-600 hover:bg-gray-500 text-white"
                    >
                        إلغاء
                    </button>
                    <button
                        onClick={handleSave}
                        className="font-semibold py-2 px-4 rounded-lg transition-colors duration-200 bg-teal-600 hover:bg-teal-500 text-white"
                    >
                        حفظ النص المعدل
                    </button>
                </div>
            )}
        </div>
        
        <div className="flex justify-center">
            <button
                onClick={onRegenerateDialogue}
                disabled={isRegenerating || isEditing}
                className="flex items-center justify-center gap-2 font-semibold py-2 px-5 rounded-lg transition-all duration-300 ease-in-out bg-gray-700 hover:bg-gray-600 text-white shadow-md disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
                title={isEditing ? "احفظ تعديلاتك أو قم بإلغائها أولاً" : ""}
            >
                {isRegenerating ? (
                   <>
                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                     جاري التحديث...
                   </>
                ) : (
                    <>
                        <RegenerateIcon />
                        إعادة إنشاء الحوار
                    </>
                )}
            </button>
        </div>
        
        <PromptCard title="نص الصورة المصغرة" prompt={imagePrompt} />
    </div>
  );
};
