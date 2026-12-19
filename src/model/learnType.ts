/**
 * 線上學習類別
 */
export interface LearnType {
  id: string;
  title: string;
  link?: string;
  icon?: string;
  image?: string;
  children?: LearnType[];
}
