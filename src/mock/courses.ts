import { Course } from 'src/model/course';

// 展示用的虛構課程資料
export const courseCatalog: Course[] = [
  { id: 1, title: '數位行銷到智慧體驗之個案及演練', subTitle: '約 2 小時', learnPeriod: '無期間', finishedRate: 100 },
  { id: 2, title: 'Excel 資料分析實務：樞紐分析與圖表', subTitle: '約 3 小時', learnPeriod: '無期間', finishedRate: 65 },
  { id: 3, title: '職場簡報設計：讓數據說故事', subTitle: '約 1.5 小時', learnPeriod: '30 天', finishedRate: 40 },
  { id: 4, title: 'Python 程式入門：從零開始自動化', subTitle: '約 6 小時', learnPeriod: '90 天', finishedRate: 20 },
  { id: 5, title: '專案管理基礎與敏捷開發', subTitle: '約 4 小時', learnPeriod: '無期間', finishedRate: 100 },
  { id: 6, title: '商業英文書信寫作', subTitle: '約 2.5 小時', learnPeriod: '60 天', finishedRate: 0 },
  { id: 7, title: '生成式 AI 工具在工作上的應用', subTitle: '約 2 小時', learnPeriod: '無期間', finishedRate: 85 },
  { id: 8, title: '個人理財與退休規劃', subTitle: '約 3 小時', learnPeriod: '無期間', finishedRate: 50 },
  { id: 9, title: '基礎攝影與手機影像後製', subTitle: '約 2 小時', learnPeriod: '30 天', finishedRate: 10 },
  { id: 10, title: '餐飲創業：從市場調查到展店', subTitle: '約 5 小時', learnPeriod: '90 天', finishedRate: 0 },
  { id: 11, title: '資訊安全意識：辨識釣魚郵件', subTitle: '約 1 小時', learnPeriod: '無期間', finishedRate: 100 },
  { id: 12, title: '長照服務概論與照顧技巧', subTitle: '約 4 小時', learnPeriod: '60 天', finishedRate: 30 },
  { id: 13, title: '華語教學入門：給外籍學員的課程設計', subTitle: '約 3 小時', learnPeriod: '無期間', finishedRate: 75 },
  { id: 14, title: '社群經營與短影音行銷', subTitle: '約 2.5 小時', learnPeriod: '30 天', finishedRate: 0 },
  { id: 15, title: '情緒管理與職場溝通', subTitle: '約 1.5 小時', learnPeriod: '無期間', finishedRate: 100 },
  { id: 16, title: '永續發展與企業 ESG 入門', subTitle: '約 2 小時', learnPeriod: '無期間', finishedRate: 55 },
];

// 依位移量取出 count 筆課程，資料不夠時從頭循環
export function pickCourses(offset: number, count: number): Course[] {
  return Array.from({ length: count }, (_, i) => courseCatalog[(offset + i) % courseCatalog.length]);
}
