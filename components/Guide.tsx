
import React from 'react';

interface GuideProps {
  onClose: () => void;
}

const Guide: React.FC<GuideProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="p-8 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-2xl font-serif italic text-white">Cách xây dựng âm thanh của bạn</h2>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 space-y-6 text-zinc-400 overflow-y-auto max-h-[70vh]">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-orange-500 font-bold">1</div>
            <div>
              <h4 className="text-white font-bold mb-1">Dán kịch bản của bạn</h4>
              <p className="text-sm">Mô tả cảnh quay, cảm xúc, hoặc chỉ cần dán đoạn đối thoại. AI phân tích ngữ cảnh để tìm nhịp độ và nhạc cụ phù hợp.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-orange-500 font-bold">2</div>
            <div>
              <h4 className="text-white font-bold mb-1">Cấu hình thông số</h4>
              <p className="text-sm">Chọn từ các tâm trạng điện ảnh có sẵn như 'Kinh dị' hoặc 'Hào hùng'. Bật lời bài hát nếu bạn muốn một ca khúc chủ đề.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-orange-500 font-bold">3</div>
            <div>
              <h4 className="text-white font-bold mb-1">Tạo & Sử dụng với Suno</h4>
              <p className="text-sm">Sao chép "Style Tags" và dán vào trường "Style" trong Suno AI. Sao chép lời bài hát vào trường lời. Điều này đảm bảo nhạc của bạn khớp hoàn hảo với tầm nhìn hình ảnh.</p>
            </div>
          </div>

          <div className="bg-orange-600/10 border border-orange-500/20 p-4 rounded-xl">
            <h5 className="text-orange-500 font-bold text-xs uppercase mb-2">Mẹo chuyên gia</h5>
            <p className="text-xs italic text-orange-200/60 leading-relaxed">
              Sử dụng "Tùy chỉnh thể loại" để trộn các phong cách. Ví dụ: "Lofi Beats phối với Cello u tối" hoặc "Synth Kinh dị thập niên 80 với Kèn đồng dàn nhạc méo tiếng".
            </p>
          </div>
        </div>

        <div className="p-8 bg-black/40 border-t border-zinc-800 text-center">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-orange-500 hover:text-white transition-all"
          >
            Tôi đã sẵn sàng sáng tác
          </button>
        </div>
      </div>
    </div>
  );
};

export default Guide;
