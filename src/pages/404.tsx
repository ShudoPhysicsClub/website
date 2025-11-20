import Header from '@/components/Header';
import PageProps from '@/prop';
import { Helmet } from 'react-helmet';

const _404 = (prop: PageProps) => {
  const title = `${prop.title} - 修道物理班`;

  return (
    <>
      <Header />

      <Helmet>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
      </Helmet>

      <section className="flex min-h-[70vh] items-center border-b border-slate-200 bg-white">
        <div className="section-shell">
          <div className="card-surface -mt-10 px-8 py-12 text-center">
            <p className="section-eyebrow text-slate-500">{'Error 404'}</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-900">{'ページが見つかりません'}</h1>
            <p className="mt-4 text-lg text-slate-600">{'URLが正しいかご確認のうえ、ホームに戻って操作をやり直してください。'}</p>
            <a
              href="/"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-base font-semibold text-white">
              {'ホームへ戻る'}
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default _404;
