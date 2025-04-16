import DescriptionCard from '@/components/DescriptionCard';
import PageProps from '@/prop';

import index from '@/data/index';
import ActivityTimeTable from '@/components/ActivityTimeTable';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';

const Index = (prop: PageProps) => {
  const isSmartphone = UseMediaQuery(mediaQuery.smartphone);

  const titleText = isSmartphone ? 'text-5xl md:text-5xl' : 'text-5xl md:text-5xl';

  return (
    <>
      <title>{`${prop.title} - 修道物理班`}</title>
      <meta content={`${prop.title} - 修道物理班`} property="og:title" />

      <section className="bg-gradient-to-tl from-white via-gray-100 to-blue-200 relative w-full h-screen">
        <div className="relative z-10 flex items-center justify-center text-center px-6">
          <div>
            <h1 id="index-title" className={'mt-[15vh] font-bold leading-tight ' + titleText}>
              修道物理班
            </h1>
            <h1 id="index-title" className={'font-bold leading-tight mb-4 text-3xl md:text-3xl'}>
              Shudo Physics Cub
            </h1>

            {/* <!-- <p id = "index-subtitle" className="text-lg md:text-xl mb-8"> /  / e-sports</p> --> */}

            <ul className="index-subtitle text-lg md:text-xl mb-8">
              <li className={'inline-block px-[10px]'}>ドローンサッカー</li>
              <li className={'inline-block px-[10px]'}>プログラミング</li>
              <li className={'inline-block px-[10px]'}>e-sports</li>
            </ul>
          </div>
        </div>
      </section>

      <DescriptionCard title={index.about.title} text={index.about.text} />
      <DescriptionCard title={index.for_you.title} text={index.for_you.text} />
      <DescriptionCard title={index.schedule.title} text="" />

      <ActivityTimeTable />
    </>
  );
};

export default Index;
