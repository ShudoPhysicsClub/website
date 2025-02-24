export interface Article {
  title: string;
  subtitle: string;
  filename: string;
  date: { year: number; month: number; day: number };
}

export const articles: Article[] = [
  {
    title: '最初の記事',
    subtitle: "スタイルのテストとかに使います。",
    filename: 'first',
    date: { year: 2025, month: 2, day: 24 }
  }
];
