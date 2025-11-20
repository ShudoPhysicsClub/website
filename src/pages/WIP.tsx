import Header from '@/components/Header';
import PageProps from '@/prop';
import { Helmet } from 'react-helmet';

const WIP = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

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
          <p className="section-eyebrow text-slate-500">{'Coming Soon'}</p>
          <h1 className="section-heading">{'ただいま整備中です'}</h1>
          <p className="section-subtitle max-w-2xl">{'公開までしばらくお待ちください。完成し次第、最新情報をお知らせします。'}</p>
        </div>
      </section>
      <section className="section-shell pb-20 pt-8">
        <div className="card-surface px-8 py-12 text-center">
          <p className="text-lg text-slate-600">{'ページの公開準備を進めています。更新が完了しましたら公式 X アカウントでもお知らせします。'}</p>
          <a
            href="https://x.com/shudo_buturi"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-base font-semibold text-white">
            {'公式 X を見る'}
          </a>
        </div>
      </section>
    </>
  );
};

export default WIP;
