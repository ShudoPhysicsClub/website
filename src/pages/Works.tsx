import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import PageProps from '@/prop';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import { isSmartPhone } from '@/userAgent';
import Work from '@/data/works';
import HeaderSP from '@/components/HeaderSP';
import Header from '@/components/Header';

const Works = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;
  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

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
            <h1 className="text-3xl font-bold">{'作品紹介'}</h1>
            <div className="flex justify-between items-center mb-4">{searchBox}</div>
          </>
        ) : (
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">{'作品紹介'}</h1>
            {searchBox}
          </div>
        )}
        <ul className="space-y-4">
          {sortWorks(filterWorks(allWorks)).map((work) => (
            <li key={work.filename} className="p-4 border rounded shadow cursor-pointer hover:bg-secondary" onClick={() => handleWorkClick(work)}>
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">{work.title}</h2>
                <span className="text-sm text-gray-500">{work.filename}</span>
              </div>
              <p className="mt-2 text-gray-700">{truncateContent(work.subtitle)}</p>
              <p className="text-gray-600">{`作者: ${work.author}`}</p>
              <p className="text-gray-600">{`作成日: ${new Date(Date.parse(work.date)).toLocaleDateString()}`}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Works;
