import DescriptionCard from '@/components/DescriptionCard';
import ActivityTimeTable from '@/components/ActivityTimeTable';
import index from '@/data/index';
import PageProps from '@/prop';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';

const HeroSection = () => (
  <section className="border-b border-slate-200 bg-white">
    <div className="section-shell flex flex-col gap-10 py-16 lg:flex-row lg:items-center">
      <div className="flex-1">
        <p className="section-eyebrow text-slate-500">SHUDO PHYSICS CLUB</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{'やりたいことが見つかる'}</h1>
        <p className="section-subtitle max-w-2xl">
          {'プログラミング、映像制作、ドローンサッカーやe-sports。 修道物理班では、非常に多くの活動を行っています。'}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="/works"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
            {'作品を見る'}
          </a>
          <a
            href="/articles"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-400">
            {'記事を読む'}
          </a>
        </div>
      </div>
      <div className="flex-1">
        <div className="card-surface overflow-hidden">
          <img className="h-full w-full object-cover" src="/images/home/home1.png" alt="活動風景" />
        </div>
      </div>
    </div>
  </section>
);

const Index = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

  return (
    <>
      <Header isMainPage />
      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
      </Helmet>

      <main className="flex flex-col gap-16 pb-16 pt-24 sm:gap-20 sm:pt-24">
        <HeroSection />

        <section className="section-shell grid gap-6 lg:grid-cols-2">
          <DescriptionCard title={index.about.title} text={index.about.text} />
          <DescriptionCard title={index.for_you.title} text={index.for_you.text} />
        </section>

        <ActivityTimeTable />

        <section className="section-shell">
          <div className="card-surface px-6 py-10 sm:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="section-eyebrow text-slate-500">{'JOIN US'}</p>
                <h2 className="section-heading">{'見学はいつでも歓迎です'}</h2>
                <p className="section-subtitle max-w-3xl">
                  {'普段は自由に、班員一人ひとりが様々な活動をしています。放課後に中庭から覗いてみてください！'}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="/works"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-3 text-sm font-medium text-white">
                  {'過去作品を見る'}
                </a>
                {/* <a
                  href="/members"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-7 py-3 text-sm font-medium text-slate-900">
                  {'班員紹介 (準備中)'}
                </a> */}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
