
import React, { useState, useEffect } from 'react';

interface SettingsProps {
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('GEMINI_API_KEY');
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleSave = () => {
    localStorage.setItem('GEMINI_API_KEY', apiKey);
    setSaved(true);
    // Thay vì reload, chúng ta chỉ cần đóng modal sau một khoảng chờ ngắn
    // Vì generateOST luôn đọc trực tiếp từ localStorage mỗi lần gọi
    setTimeout(() => {
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <h2 className="text-lg font-bold uppercase tracking-widest text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Cấu hình API
          </h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 space-y-6">
          <p className="text-sm text-zinc-400 leading-relaxed">
            Vui lòng nhập <span className="text-orange-500 font-bold">Google Gemini API Key</span> của bạn để bắt đầu thiết kế nhạc phim.
          </p>
          
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-2">Gemini API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                setSaved(false);
              }}
              placeholder="Dán key của bạn tại đây..."
              className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all font-mono text-sm"
            />
          </div>

          <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase mb-2">Trạng thái</h4>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${apiKey ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <span className="text-xs text-zinc-400">
                {saved ? 'Đã lưu thành công!' : (apiKey ? 'Sẵn sàng lưu' : 'Chưa có cấu hình')}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-black/40 border-t border-zinc-800 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 text-sm font-bold text-zinc-500 hover:text-white transition-colors"
          >
            Đóng
          </button>
          <button 
            onClick={handleSave}
            disabled={saved}
            className={`flex-[2] py-3 text-white text-sm font-bold rounded-xl transition-all shadow-lg ${
              saved ? 'bg-green-600 cursor-default' : 'bg-orange-600 hover:bg-orange-500 shadow-orange-900/20'
            }`}
          >
            {saved ? 'Đã lưu' : 'Lưu cấu hình'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
