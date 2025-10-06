import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Article from '@/data/articles';
import PageProps from '@/prop';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import { isSmartPhone } from '@/userAgent';
import HeaderSP from '@/components/HeaderSP';
import Header from '@/components/Header';

const Articles = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;
  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  const [sortKey, setSortKey] = useState<string>('date');
  const [sortOrder, setSortOrder] = useState<string>('desc');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const navigate = useNavigate();

  const handleArticleClick = (article: Article) => {
    navigate(`/article/${article.filename}`);
  };

  const truncateContent = (content: string) => (content.length > 50 ? content.substring(0, 50) + '...' : content);

  const sortArticles = (articles: Article[]) => {
    const sortedArticles = [...articles];
    return sortedArticles.sort((a, b) => {
      let comparison = 0;
      if (sortKey === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortKey === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else if (sortKey === 'filename') {
        comparison = a.filename.localeCompare(b.filename);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  };

  const filterArticles = (articles: Article[]) =>
    articles.filter((article) => {
      const query = searchQuery.toLowerCase();
      return (
        article.title.toLowerCase().includes(query) ||
        article.filename.toLowerCase().includes(query) ||
        article.subtitle.toLowerCase().includes(query)
      );
    });

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch('/articles.json');
        const data = (await res.json()) as Article[];
        setAllArticles(data);
      } catch {
        console.log('【Devモード】');
        console.log('開発環境なので記事は表示されません。');
      }
    };
    fetchArticles();
  }, []);

  const searchBox = (
    <div className="flex items-center">
      <input
        type="text"
        placeholder="検索..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border p-2 rounded mr-2"
      />
      <select
        value={`${sortKey}-${sortOrder}`}
        onChange={(e) => {
          const [key, order] = e.target.value.split('-');
          setSortKey(key);
          setSortOrder(order);
        }}
        className="border p-2 rounded">
        <option value="date-asc">{'作成日 昇順'}</option>
        <option value="date-desc">{'作成日 降順'}</option>
        <option value="title-asc">{'タイトル 昇順'}</option>
        <option value="title-desc">{'タイトル 降順'}</option>
        <option value="filename-asc">{'ファイル名 昇順'}</option>
        <option value="filename-desc">{'ファイル名 降順'}</option>
      </select>
    </div>
  );

  return (
    <>
      {isSmartphone ? <HeaderSP /> : <Header isMainPage={false} />}
      <div className="container mx-auto p-4 max-w-5xl">
        <Helmet>
          <title>{title}</title>
          <meta property="og:title" content={title} />
          <meta name="twitter:title" content={title} />
        </Helmet>
        {isSmartphone ? (
          <>
            <h1 className="text-3xl font-bold">{'記事一覧'}</h1>
            <div className="flex justify-between items-center mb-4">{searchBox}</div>
          </>
        ) : (
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">{'記事一覧'}</h1>
            {searchBox}
          </div>
        )}
        <ul className="space-y-4">
          {sortArticles(filterArticles(allArticles)).map((article) => (
            <li
              key={article.filename}
              className="p-4 border rounded shadow cursor-pointer hover:bg-secondary"
              onClick={() => handleArticleClick(article)}>
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">{article.title}</h2>
                <span className="text-sm text-gray-500">{article.filename}</span>
              </div>
              <p className="mt-2 text-gray-700">{truncateContent(article.subtitle)}</p>
              <p className="text-gray-600">{`著者: ${article.author}`}</p>
              <p className="text-gray-600">{`作成日: ${new Date(Date.parse(article.date)).toLocaleDateString()}`}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Articles;
