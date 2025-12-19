
import React, { useState, useEffect } from 'react';
import { AdContent, AspectRatio, BANNER_SIZES } from './types';
import { generateAdCopy, generateHeroImage } from './services/geminiService';
import ApiKeyModal from './components/ApiKeyModal';
import Banner from './components/Banner';

const ASPECT_RATIOS: AspectRatio[] = ['1:1', '3:4', '4:3', '9:16', '16:9'];

const LOADING_MESSAGES = [
  "제품의 가치를 분석하는 중...",
  "마음을 움직이는 문구를 작성 중...",
  "가장 따뜻한 비주얼을 상상 중...",
  "고화질 에셋을 렌더링 중...",
  "컬러와 타이포그래피를 다듬는 중...",
  "브랜드의 새로운 룩을 완성 중...",
];

const App: React.FC = () => {
  const [modelTier, setModelTier] = useState<'standard' | 'pro'>('standard');
  const [hasKey, setHasKey] = useState<boolean>(true); 
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>('16:9');
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);
  const [adContent, setAdContent] = useState<AdContent | null>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (modelTier === 'pro') {
      const checkKey = async () => {
        const aistudio = (window as any).aistudio;
        if (aistudio && await aistudio.hasSelectedApiKey()) {
          setHasKey(true);
        } else {
          setHasKey(false);
        }
      };
      checkKey();
    } else {
      setHasKey(true);
    }
  }, [modelTier]);

  useEffect(() => {
    if (loading) {
      let i = 0;
      const interval = setInterval(() => {
        i = (i + 1) % LOADING_MESSAGES.length;
        setLoadingMsg(LOADING_MESSAGES[i]);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !description) return;

    setLoading(true);
    setError(null);
    setAdContent(null);
    setHeroImage(null);

    try {
      const content = await generateAdCopy(productName, description);
      setAdContent(content);

      const imageUrl = await generateHeroImage(content.imagePrompt, selectedRatio, modelTier === 'pro');
      setHeroImage(imageUrl);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        if (modelTier === 'pro') setHasKey(false);
        setError("API 키에 문제가 발생했습니다. Pro 모드라면 키를 다시 선택해주세요.");
      } else {
        setError("에셋 생성에 실패했습니다. 다시 시도해주세요.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-orange-200">
      {modelTier === 'pro' && !hasKey && <ApiKeyModal onSuccess={() => setHasKey(true)} />}

      {/* Header */}
      <header className="bg-white/70 backdrop-blur-md border-b border-orange-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-black text-white shadow-lg shadow-orange-500/20">B</div>
            <h1 className="text-xl font-display font-bold tracking-tight text-stone-800">BannerGen <span className="text-orange-600">Pro</span></h1>
          </div>
          <div className="flex items-center gap-4">
            {modelTier === 'pro' && (
              <button 
                onClick={() => (window as any).aistudio.openSelectKey().then(() => setHasKey(true))}
                className="text-xs text-stone-500 hover:text-orange-600 font-medium transition-colors flex items-center gap-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3y-2.5 2.5z"/></svg>
                API 키 교체
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form */}
          <section className="lg:col-span-4 space-y-8 bg-white border border-orange-100 p-8 rounded-3xl shadow-sm">
            <div>
              <h2 className="text-xl font-display font-bold mb-2 text-stone-800">광고 제작하기</h2>
              <p className="text-stone-500 text-sm">생성 모드를 선택하고 제품 정보를 입력하세요.</p>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">생성 모드 설정</label>
              <div className="grid grid-cols-2 gap-3 p-1.5 bg-stone-50 rounded-2xl border border-stone-100">
                <button
                  onClick={() => setModelTier('standard')}
                  className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                    modelTier === 'standard' 
                      ? 'bg-white text-orange-600 shadow-sm border border-orange-100' 
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  무료 체험
                </button>
                <button
                  onClick={() => setModelTier('pro')}
                  className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                    modelTier === 'pro' 
                      ? 'bg-white text-orange-600 shadow-sm border border-orange-100' 
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  고화질 (Pro)
                </button>
              </div>
              <p className="text-[11px] text-stone-500 italic leading-relaxed px-1">
                {modelTier === 'standard' 
                  ? "Gemini 2.5 Flash를 사용하여 빠르게 테스트합니다." 
                  : "Gemini 3 Pro로 실사 수준의 고화질 광고를 제작합니다."}
              </p>
            </div>

            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">제품명</label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="예: 루모스 스마트워치"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:bg-white transition-all text-stone-800 placeholder:text-stone-300"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">제품 설명 및 URL</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="예: 태양광 충전이 가능한 프리미엄 피트니스 트래커. 구매는 www.lumos.com"
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:bg-white transition-all text-stone-800 placeholder:text-stone-300 min-h-[100px] resize-none"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>
                  메인 이미지 비율
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {ASPECT_RATIOS.map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setSelectedRatio(ratio)}
                      className={`py-2 text-[10px] font-bold rounded-lg border transition-all ${
                        selectedRatio === ratio 
                          ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/20' 
                          : 'bg-stone-50 border-stone-100 text-stone-400 hover:border-stone-300'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
                  loading ? 'bg-stone-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-500 shadow-orange-600/30 active:scale-[0.98]'
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    에셋 생성 중...
                  </>
                ) : (
                  <>
                    배너 번들 생성하기
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </>
                )}
              </button>
            </form>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-500 text-xs font-medium leading-relaxed">
                {error}
              </div>
            )}
          </section>

          {/* Right Column: Previews */}
          <section className="lg:col-span-8">
            {!adContent && !loading && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-orange-100 rounded-[2.5rem] bg-white/40 backdrop-blur-sm">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 text-stone-800">멋진 광고를 만들어볼까요?</h3>
                <p className="text-stone-400 max-w-sm text-sm">제품의 특징을 입력하면 AI가 모든 표준 규격에 맞춘 전문적인 배너 세트를 디자인합니다.</p>
              </div>
            )}

            {loading && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12">
                <div className="relative mb-12">
                  <div className="w-24 h-24 border-4 border-orange-100 rounded-full"></div>
                  <div className="absolute inset-0 w-24 h-24 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-4 bg-orange-50 rounded-full animate-pulse flex items-center justify-center">
                    <span className="text-orange-500">✨</span>
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 text-stone-800 animate-pulse">에셋 디자인 중</h3>
                <p className="text-stone-500 font-medium tracking-wide h-6">{loadingMsg}</p>
                <p className="text-[11px] text-stone-400 mt-8">
                  {modelTier === 'pro' ? "Gemini Pro가 정교한 고품질 이미지를 생성하고 있습니다..." : "Gemini Flash가 빠르게 배너를 구상하고 있습니다..."}
                </p>
              </div>
            )}

            {adContent && heroImage && !loading && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                <div className="flex items-end justify-between border-b border-orange-100 pb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <h2 className="text-2xl font-display font-bold text-stone-800">생성된 배너 세트</h2>
                      <span className={`px-2.5 py-0.5 text-[10px] font-black rounded-lg uppercase tracking-wider ${modelTier === 'pro' ? 'bg-amber-100 text-amber-700' : 'bg-orange-100 text-orange-700'}`}>
                        {modelTier} tier
                      </span>
                    </div>
                    <p className="text-stone-500 text-sm">브랜드 가이드를 반영한 다채로운 규격의 배너들입니다.</p>
                  </div>
                  <button 
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-5 py-2.5 bg-white border border-orange-100 hover:border-orange-200 text-stone-700 hover:text-orange-600 rounded-xl text-sm font-bold transition-all shadow-sm active:scale-[0.97]"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                    전체 저장
                  </button>
                </div>

                <div className="flex flex-wrap gap-16 justify-center lg:justify-start">
                  {BANNER_SIZES.map((size) => (
                    <Banner
                      key={size.name}
                      size={size}
                      content={adContent}
                      imageUrl={heroImage}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
