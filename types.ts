
export interface AdContent {
  headline: string;
  subheadline: string;
  cta: string;
  imagePrompt: string;
  accentColor: string;
  textColor: string;
}

// Fixed: Only include aspect ratios supported by gemini-3-pro-image-preview ("1:1", "3:4", "4:3", "9:16", and "16:9").
export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface BannerSize {
  name: string;
  width: number;
  height: number;
}

export const BANNER_SIZES: BannerSize[] = [
  { name: 'Medium Rectangle', width: 300, height: 250 },
  { name: 'Leaderboard', width: 728, height: 90 },
  { name: 'Wide Skyscraper', width: 160, height: 600 },
  { name: 'Large Rectangle', width: 336, height: 280 },
  { name: 'Mobile Leaderboard', width: 320, height: 50 },
  { name: 'Half Page', width: 300, height: 600 },
  { name: 'Square', width: 250, height: 250 },
  { name: 'Large Mobile Banner', width: 320, height: 100 },
];
