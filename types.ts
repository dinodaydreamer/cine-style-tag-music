
export enum Mood {
  TVC = 'Quảng cáo / TVC',
  HORROR = 'Kinh dị / Giật gân',
  DRAMA = 'Kịch tính / Cảm xúc',
  INSPIRATIONAL = 'Truyền cảm hứng / Hào hùng',
  ACTION = 'Hành động / Năng lượng cao',
  SCIFI = 'Viễn tưởng / Tương lai',
  ROMANTIC = 'Lãng mạn / Nhẹ nhàng',
  DOCUMENTARY = 'Phóng sự / Không khí',
  CUSTOM = 'Tùy chỉnh thể loại'
}

export type Duration = '30s' | '45s' | '1m' | '1m30s' | '2m' | '3m' | '4m' | '5m';

export interface OSTGenerationRequest {
  script: string;
  duration: Duration;
  mood: Mood;
  customMood?: string;
  hasLyrics: boolean;
}

export interface OSTGenerationResponse {
  styleTags: string;
  title: string;
  lyrics?: string;
  musicalStructure: string;
  explanation: string;
}
