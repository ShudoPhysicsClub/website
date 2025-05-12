export interface Article {
  title: string;
  subtitle: string;
  filename: string;
  date: Date;
  author: string;
}

export const articles: Article[] = [
  // {
  //   title: '最初の記事',
  //   subtitle: 'スタイルのテストとかに使います。',
  //   filename: 'first',
  //   date: new Date('2025-02-24'),
  //   author: '砂田翔太'
  // },
  {
    title: '2025年度物理班修中入門を公開します。',
    subtitle: '',
    filename: '2025nyumon',
    date: new Date('2025-04-12'),
    author: '砂田翔太'
  },
  {
    title: '入班デモンストレーションに「BUTSURY DAYS」を展示しました。',
    subtitle: '',
    filename: 'butsury-days',
    date: new Date('2025-04-26'),
    author: '砂田翔太'
  },
  {
    title: "簡単なmarkdown記述法を紹介します。",
    subtitle: "",
    filename: "md-write",
    date: new Date("2025-05-11"),
    author: "玉田賢史朗"
  }
];
