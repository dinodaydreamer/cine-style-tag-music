
import React, { useState } from 'react';
import { Mood, Duration, OSTGenerationRequest } from '../types';

interface FormProps {
  onSubmit: (data: OSTGenerationRequest) => void;
  isLoading: boolean;
}

const moods: Mood[] = [
  Mood.TVC, Mood.HORROR, Mood.DRAMA, Mood.INSPIRATIONAL, 
  Mood.ACTION, Mood.SCIFI, Mood.ROMANTIC, Mood.DOCUMENTARY, Mood.CUSTOM
];

const durations: Duration[] = ['30s', '45s', '1m', '1m30s', '2m', '3m', '4m', '5m'];

const SAMPLES = [
  {
    script: "Cảnh: Thành phố Sài Gòn năm 2077 dưới cơn mưa axit mờ ảo. Một cyborg đang ngồi suy tư bên cửa sổ nhìn xuống dòng xe bay tấp nập. Nhạc phong cách Cyberpunk, pha trộn nhạc cụ dân tộc Việt Nam (đàn bầu) với tiếng Synth u tối và nhịp beat chậm (low-fi).",
    mood: Mood.SCIFI,
    duration: '1m30s' as Duration,
    hasLyrics: true
  },
  {
    script: "Cảnh: Một người lính già ngồi bên đống lửa tàn sau trận chiến, nhìn bức ảnh gia đình nhòe nước mắt. Khói súng vẫn còn vương trên cánh đồng phía sau. Nhạc cần bắt đầu bằng tiếng Violin lẻ loi, dần dần phát triển thành một dàn nhạc giao hưởng u buồn nhưng hùng tráng.",
    mood: Mood.DRAMA,
    duration: '2m' as Duration,
    hasLyrics: false
  }
];

const Form: React.FC<FormProps> = ({ onSubmit, isLoading }) => {
  const [script, setScript] = useState('');
  const [mood, setMood] = useState<Mood>(Mood.DRAMA);
  const [customMood, setCustomMood] = useState('');
  const [duration, setDuration] = useState<Duration>('1m');
  const [hasLyrics, setHasLyrics] = useState(false);

  const applySample = () => {
    const randomSample = SAMPLES[Math.floor(Math.random() * SAMPLES.length)];
    setScript(randomSample.script);
    setMood(randomSample.mood);
    setDuration(randomSample.duration);
    setHasLyrics(randomSample.hasLyrics);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!script.trim()) return;
    onSubmit({ script, mood, customMood, duration, hasLyrics });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <div className="flex justify-between items-end mb-2">
          <label className="block text-sm font-bold uppercase tracking-wider text-zinc-500">Kịch bản & Mô tả âm nhạc</label>
          <button 
            type="button" 
            onClick={applySample}
            className="text-[10px] font-bold text-orange-500 hover:text-orange-400 uppercase tracking-tighter border border-orange-500/30 px-2 py-0.5 rounded transition-all bg-orange-500/5"
          >
            Sử dụng mẫu
          </button>
        </div>
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="Mô tả cảnh quay và hướng dẫn âm nhạc... (Ví dụ: Một trận chiến hào hùng với dàn nhạc giao hưởng mạnh mẽ)"
          className="w-full h-40 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all resize-none leading-relaxed"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold uppercase tracking-wider text-zinc-500 mb-2">Tâm trạng / Mục đích</label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value as Mood)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            {moods.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold uppercase tracking-wider text-zinc-500 mb-2">Thời lượng mục tiêu</label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value as Duration)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
          >
            {durations.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {mood === Mood.CUSTOM && (
        <div className="animate-in fade-in duration-300">
          <label className="block text-sm font-bold uppercase tracking-wider text-zinc-500 mb-2">Nhập thể loại tùy chỉnh</label>
          <input
            type="text"
            value={customMood}
            onChange={(e) => setCustomMood(e.target.value)}
            placeholder="Ví dụ: Cyberpunk Synthwave Heavy Metal"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
            required
          />
        </div>
      )}

      <div className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
        <div>
          <span className="block text-sm font-medium text-zinc-300">Tạo lời bài hát?</span>
          <span className="text-[10px] text-zinc-500 italic uppercase">Kèm lời hoặc Instrumental</span>
        </div>
        <button
          type="button"
          onClick={() => setHasLyrics(!hasLyrics)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${hasLyrics ? 'bg-orange-500' : 'bg-zinc-700'}`}
        >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${hasLyrics ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading || !script.trim()}
        className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all ${
          isLoading 
            ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
            : 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/40 active:scale-[0.98]'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang biên soạn...
          </span>
        ) : 'Thiết kế OST ngay'}
      </button>
    </form>
  );
};

export default Form;
