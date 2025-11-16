import Header from '@/components/Header';
import HeaderSP from '@/components/HeaderSP';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import PageProps from '@/prop';
import { isSmartPhone } from '@/userAgent';
import { Helmet } from 'react-helmet';

const WIP = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <>
      {isSmartphone ? <HeaderSP /> : <Header isMainPage={false} />}
      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
      </Helmet>
      <div className="flex items-center text-center justify-center mb-4">
        <div className="flex flex-col my-30 bg-gray-100 text-gray-800 font-sans p-[10%]">
          <h1 className="text-4xl mb-4">{'現在整備中'}</h1>
          <p className="text-xl">{'このページは現在整備中です。'}</p>
          <p className="text-xl">{'しばらくお待ちください。'}</p>
        </div>
      </div>
    </>
  );
};

export default WIP;
