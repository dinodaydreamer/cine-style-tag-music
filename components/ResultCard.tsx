
import React, { useState } from 'react';
import { OSTGenerationResponse } from '../types';

interface ResultCardProps {
  result: OSTGenerationResponse;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl cinematic-shadow">
        <div className="bg-gradient-to-r from-orange-600/20 via-orange-600/5 to-transparent p-8 border-b border-zinc-800">
          <div className="text-[10px] text-orange-500 font-bold uppercase tracking-[0.3em] mb-2">Bản thiết kế nhạc phim gốc</div>
          <h2 className="text-4xl font-serif text-white mb-4 leading-tight">{result.title}</h2>
          
          <div className="flex flex-wrap gap-2 mb-2">
            {result.styleTags.split(',').map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-zinc-800/80 border border-zinc-700 rounded-full text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>

        <div className="p-8 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Suno Style Tags</h3>
              <button 
                onClick={() => copyToClipboard(result.styleTags, 'tags')}
                className={`text-xs px-3 py-1 rounded-md font-bold transition-all ${copied === 'tags' ? 'bg-green-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-orange-600 hover:text-white'}`}
              >
                {copied === 'tags' ? 'Đã sao chép!' : 'Sao chép Tags'}
              </button>
            </div>
            <div className="p-4 bg-black border border-zinc-800 rounded-xl font-mono text-orange-500 text-sm break-words shadow-inner">
              {result.styleTags}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Cấu trúc âm nhạc</h3>
            <p className="text-zinc-300 leading-relaxed italic border-l-2 border-orange-600/50 pl-4 py-1">
              {result.musicalStructure}
            </p>
          </section>

          {result.lyrics && (
            <section className="animate-in fade-in duration-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Lời bài hát gợi ý</h3>
                <button 
                  onClick={() => copyToClipboard(result.lyrics || '', 'lyrics')}
                  className={`text-xs px-3 py-1 rounded-md font-bold transition-all ${copied === 'lyrics' ? 'bg-green-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-orange-600 hover:text-white'}`}
                >
                  {copied === 'lyrics' ? 'Đã sao chép!' : 'Sao chép Lời'}
                </button>
              </div>
              {/* Sử dụng Arial, in nghiêng (italic) cho lời bài hát, đảm bảo Unicode tiếng Việt hiển thị tốt */}
              <div 
                className="p-8 bg-zinc-950 border border-zinc-800 rounded-xl max-h-[500px] overflow-y-auto whitespace-pre-wrap text-xl leading-[1.8] text-zinc-300 italic tracking-normal shadow-inner"
                style={{ fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif' }}
              >
                {result.lyrics}
              </div>
            </section>
          )}

          <section className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg className="w-12 h-12 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H21.017V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8C8.55228 16 9 15.5523 9 15V9C9 8.44772 8.55228 8 8 8H5C3.89543 8 3 7.10457 3 6V5C3 3.89543 3.89543 3 5 3H10V15C10 18.3137 7.31371 21 4 21H3Z" /></svg>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3 flex items-center gap-2">
              <span className="w-1 h-1 bg-orange-500 rounded-full"></span>
              Ghi chú từ AI Composer
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed relative z-10">
              {result.explanation}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
