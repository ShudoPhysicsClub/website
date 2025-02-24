export interface Article {
  title: string;
  subtitle: string;
  filename: string;
  date: Date;
}

export const articles: Article[] = [
  {
    title: '最初の記事',
    subtitle: 'スタイルのテストとかに使います。',
    filename: 'first',
    date: new Date('2025-02-24')
  },
  {
    title: '第二の記事',
    subtitle: '2つ目の記事です',
    filename: 'second',
    date: new Date('2025-02-25')
  }
];
