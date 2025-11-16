import Header from '@/components/Header';
import HeaderSP from '@/components/HeaderSP';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import PageProps from '@/prop';
import { isSmartPhone } from '@/userAgent';
import { Helmet } from 'react-helmet';

const _404 = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <>
      {isSmartphone ? <HeaderSP /> : <Header isMainPage={false} />}

      <div className="flex items-center justify-center h-screen bg-gray-100">
        <Helmet>
          <title>{title}</title>
          <meta property="og:title" content={title} />
          <meta name="twitter:title" content={title} />
        </Helmet>
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-800">{'404'}</h1>
          <p className="text-2xl text-gray-600 mt-4">{'お探しのページが見つかりませんでした。'}</p>
          <a href="/" className="mt-6 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">
            {'ホームに戻る'}
          </a>
        </div>
      </div>
    </>
  );
};

export default _404;
