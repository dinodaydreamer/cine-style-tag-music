
import React, { useState } from 'react';
import { Mood, Duration, OSTGenerationRequest, OSTGenerationResponse } from './types';
import { generateOST } from './services/geminiService';
import Header from './components/Header';
import Form from './components/Form';
import ResultCard from './components/ResultCard';
import Guide from './components/Guide';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OSTGenerationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleGenerate = async (formData: OSTGenerationRequest) => {
    // Ưu tiên key từ localStorage nếu người dùng đã nhập
    const userKey = localStorage.getItem('GEMINI_API_KEY');
    if (!userKey && !process.env.API_KEY) {
      setError('Vui lòng nhập API Key trong phần Cài đặt (biểu tượng bánh răng) để tiếp tục.');
      setShowSettings(true);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await generateOST(formData);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Không thể tạo OST. Vui lòng kiểm tra lại API Key hoặc kết nối mạng.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-100">
      <Header 
        onOpenGuide={() => setShowGuide(true)} 
        onOpenSettings={() => setShowSettings(true)}
      />
      
      <main className="flex-grow container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <section className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 shadow-2xl backdrop-blur-sm">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-orange-500 rounded-full"></span>
                Kịch bản & Thông số
              </h2>
              <Form onSubmit={handleGenerate} isLoading={loading} />
            </section>
          </div>
        </div>

        <div className="lg:col-span-7">
          <section className="min-h-[500px]">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4 py-20">
                <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-zinc-400 font-medium animate-pulse">Đang dàn dựng kiệt tác của bạn...</p>
              </div>
            ) : error ? (
              <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-8 text-center">
                <p className="text-red-400 font-medium mb-4">{error}</p>
                <div className="flex gap-3 justify-center">
                  <button 
                    onClick={() => setShowSettings(true)}
                    className="px-6 py-2 bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors text-sm font-bold"
                  >
                    Cài đặt API
                  </button>
                  <button 
                    onClick={() => setError(null)}
                    className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors text-sm font-bold"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            ) : result ? (
              <ResultCard result={result} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-zinc-800 rounded-3xl opacity-50">
                <svg className="w-24 h-24 text-zinc-700 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
                <h3 className="text-2xl font-serif italic mb-2">Sự im lặng đáng giá...</h3>
                <p className="max-w-xs text-zinc-500 text-sm">Nhập kịch bản và chọn tâm trạng để tạo ra bản nhạc hoàn hảo.</p>
              </div>
            )}
          </section>
        </div>
      </main>

      {showGuide && <Guide onClose={() => setShowGuide(false)} />}
      {showSettings && <Settings onClose={() => setShowSettings(false)} />}

      <footer className="py-6 border-t border-zinc-900 text-center text-zinc-600 text-[10px] uppercase tracking-widest font-bold">
        &copy; {new Date().getFullYear()} CineSound Architect &bull; Vận hành bởi Gemini 3 Flash
      </footer>
    </div>
  );
};

export default App;
