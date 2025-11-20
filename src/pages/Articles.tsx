import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Article from '@/data/articles';
import PageProps from '@/prop';
import Header from '@/components/Header';

const Articles = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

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
  const visibleArticles = sortArticles(filterArticles(allArticles));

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
    <div className="flex w-full flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="キーワードで検索"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base shadow-inner shadow-black/5 focus:border-indigo-400 focus:outline-none"
      />
      <select
        value={`${sortKey}-${sortOrder}`}
        onChange={(e) => {
          const [key, order] = e.target.value.split('-');
          setSortKey(key);
          setSortOrder(order);
        }}
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base font-medium text-slate-700 focus:border-indigo-400 focus:outline-none">
        <option value="date-desc">{'作成日 降順'}</option>
        <option value="date-asc">{'作成日 昇順'}</option>
        <option value="title-asc">{'タイトル 昇順'}</option>
        <option value="title-desc">{'タイトル 降順'}</option>
        <option value="filename-asc">{'ファイル名 昇順'}</option>
        <option value="filename-desc">{'ファイル名 降順'}</option>
      </select>
    </div>
  );

  return (
    <>
      <Header />
      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
      </Helmet>

      <section className="border-b border-slate-200 bg-white">
        <div className="section-shell py-14">
          <p className="section-eyebrow text-slate-500">Articles</p>
          <h1 className="section-heading">{'記事アーカイブ'}</h1>
          <p className="section-subtitle max-w-2xl">{'文化祭の記録から日々の研究ログまで、班員の視点で綴られた記録をまとめています。'}</p>
        </div>
      </section>

      <section className="section-shell space-y-8 pb-16 pt-8">
        <div className="card-surface px-6 py-6 sm:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="section-eyebrow text-slate-500">{'Search & Sort'}</p>
              <h2 className="text-2xl font-semibold text-slate-900">{'読みたい記事を探す'}</h2>
            </div>
            <div className="w-full max-w-3xl">{searchBox}</div>
          </div>
        </div>

        <ul className="grid gap-5">
          {visibleArticles.map((article) => (
            <li
              key={article.filename}
              className="card-surface cursor-pointer rounded-3xl border border-transparent px-6 py-6 transition hover:-translate-y-0.5 hover:border-indigo-200"
              onClick={() => handleArticleClick(article)}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">{article.filename}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-900">{article.title}</h2>
                </div>
                <div className="text-right text-sm text-slate-500">
                  <p>{`著者: ${article.author}`}</p>
                  <p>{`作成日: ${new Date(Date.parse(article.date)).toLocaleDateString()}`}</p>
                </div>
              </div>
              <p className="mt-4 text-base text-slate-600">{truncateContent(article.subtitle)}</p>
            </li>
          ))}
        </ul>
        {!visibleArticles.length && (
          <div className="card-surface px-8 py-10 text-center text-slate-600">
            {'条件に合致する記事はありません。検索条件を変更してみてください。'}
          </div>
        )}
      </section>
    </>
  );
};

export default Articles;
