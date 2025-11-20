import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import PageProps from '@/prop';
import Work from '@/data/works';
import Header from '@/components/Header';

const Works = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

  const [sortKey, setSortKey] = useState<string>('date');
  const [sortOrder, setSortOrder] = useState<string>('desc');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [allWorks, setAllWorks] = useState<Work[]>([]);
  const navigate = useNavigate();

  const handleWorkClick = (work: Work) => {
    navigate(`/work/${work.filename}`);
  };

  const truncateContent = (content: string) => (content.length > 50 ? content.substring(0, 50) + '...' : content);

  const sortWorks = (works: Work[]) => {
    const sortedWorks = [...works];
    return sortedWorks.sort((a, b) => {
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

  const filterWorks = (works: Work[]) =>
    works.filter((work) => {
      const query = searchQuery.toLowerCase();
      return work.title.toLowerCase().includes(query) || work.filename.toLowerCase().includes(query) || work.subtitle.toLowerCase().includes(query);
    });
  const visibleWorks = sortWorks(filterWorks(allWorks));

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const res = await fetch('/works.json');
        const data = (await res.json()) as Work[];
        setAllWorks(data);
      } catch {
        console.log('【Devモード】');
        console.log('開発環境なので作品は表示されません。');
      }
    };
    fetchWorks();
  }, []);

  const searchBox = (
    <div className="flex w-full flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="作品タイトル・ファイル名を検索"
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
          <p className="section-eyebrow text-slate-500">Works</p>
          <h1 className="section-heading">{'作品アーカイブ'}</h1>
          <p className="section-subtitle max-w-2xl">{'電子工作から映像・音響制作まで、班員が取り組む作品をピックアップして紹介します。'}</p>
        </div>
      </section>

      <section className="section-shell space-y-8 pb-16 pt-8">
        <div className="card-surface px-6 py-6 sm:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="section-eyebrow text-slate-500">{'Search & Sort'}</p>
              <h2 className="text-2xl font-semibold text-slate-900">{'作品をさがす'}</h2>
            </div>
            <div className="w-full max-w-3xl">{searchBox}</div>
          </div>
        </div>

        <ul className="grid gap-5">
          {visibleWorks.map((work) => (
            <li
              key={work.filename}
              className="card-surface cursor-pointer rounded-3xl border border-transparent px-6 py-6 transition hover:-translate-y-0.5 hover:border-indigo-200"
              onClick={() => handleWorkClick(work)}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">{work.filename}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-900">{work.title}</h2>
                </div>
                <div className="text-right text-sm text-slate-500">
                  <p>{`作者: ${work.author}`}</p>
                  <p>{`作成日: ${new Date(Date.parse(work.date)).toLocaleDateString()}`}</p>
                </div>
              </div>
              <p className="mt-4 text-base text-slate-600">{truncateContent(work.subtitle)}</p>
            </li>
          ))}
        </ul>
        {!visibleWorks.length && (
          <div className="card-surface px-8 py-10 text-center text-slate-600">
            {'条件に合致する作品はありません。検索文字列を調整してみてください。'}
          </div>
        )}
      </section>
    </>
  );
};

export default Works;
