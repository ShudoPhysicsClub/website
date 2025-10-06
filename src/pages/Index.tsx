import DescriptionCard from '@/components/DescriptionCard';
import ActivityTimeTable from '@/components/ActivityTimeTable';
import index from '@/data/index';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import PageProps from '@/prop';
import { isSmartPhone } from '@/userAgent';
import { Helmet } from 'react-helmet';
import HeaderSP from '@/components/HeaderSP';
import Header from '@/components/Header';

const HeroSection = ({ isSmartphone }: { isSmartphone: boolean }) => (
  <section className="relative w-full h-screen">
    <img className="w-[100%] h-[100%] object-cover select-none" src="/images/home/home1.png" alt="" />
    <div className="absolute bottom-[5em] right-[2em]">
      {isSmartphone ? (
        <>
          <div className="text-gray-100 font-bold text-[5dvh] text-right leading-[1]">{'修道物理班'}</div>
          <div className="text-gray-100 font-bold text-[10dvh] text-right leading-[1]">{'Shudo'}</div>
          <div className="text-gray-100 font-bold text-[10dvh] text-right leading-[1]">{'Physics'}</div>
          <div className="text-gray-100 font-bold text-[10dvh] text-right leading-[1]">{'Club'}</div>
        </>
      ) : (
        <>
          <div className="flex flex-row justify-end items-end">
            <div className="text-gray-100 font-bold text-[3em] text-right leading-[1] mr-[.5em] mb-[.2em]">{'修道物理班'}</div>
            <div className="text-gray-100 font-bold text-[7em] text-right leading-[1]">{'Shudo'}</div>
          </div>
          <div className="text-gray-100 font-bold text-[7em] text-right leading-[1]">{'Physics Club'}</div>
        </>
      )}
    </div>
  </section>
);

const Index = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <>
      {isSmartphone ? <HeaderSP /> : <Header isMainPage />}
      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
      </Helmet>

      <HeroSection isSmartphone={isSmartphone} />

      <DescriptionCard title={index.about.title} text={index.about.text} />
      <DescriptionCard title={index.for_you.title} text={index.for_you.text} />
      <DescriptionCard title={index.schedule.title} text="" />

      <ActivityTimeTable />
    </>
  );
};

export default Index;
