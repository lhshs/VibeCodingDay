
import React from 'react';

interface ApiKeyModalProps {
  onSuccess: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSuccess }) => {
  const handleOpenSelectKey = async () => {
    try {
      await (window as any).aistudio.openSelectKey();
      onSuccess();
    } catch (error) {
      console.error("Error opening key selector:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-orange-100 p-10 rounded-[2.5rem] max-w-md w-full shadow-[0_32px_64px_-16px_rgba(120,53,15,0.15)]">
        <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3y-2.5 2.5z"/></svg>
        </div>
        <h2 className="text-2xl font-display font-bold mb-4 text-stone-800">API 키가 필요합니다</h2>
        <p className="text-stone-500 mb-8 leading-relaxed text-sm">
          고화질 이미지 생성을 위해서는 <code className="text-orange-600 font-bold bg-orange-50 px-1.5 py-0.5 rounded">gemini-3-pro</code> 모델을 사용하며, 이는 결제가 활성화된 프로젝트의 API 키가 필요합니다.
        </p>
        <div className="space-y-4">
          <button
            onClick={handleOpenSelectKey}
            className="w-full py-4 px-6 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-orange-500/20 active:scale-[0.98]"
          >
            API 키 선택하기
          </button>
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center text-xs font-bold text-stone-400 hover:text-orange-600 transition-colors uppercase tracking-widest"
          >
            결제 및 요금 안내 →
          </a>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
