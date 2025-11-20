import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import RemarkMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import { Helmet } from 'react-helmet';
import Work from '@/data/works';
import '@/styles/markdown.css';
import Header from '@/components/Header';

const WorkPage = () => {
  const { workId } = useParams<{ workId: string }>();
  const [work, setWork] = useState<Work | null>(null);
  const [markdownContent, setMarkdownContent] = useState<string | null>(null);

  useEffect(() => {
    const fetchWork = async () => {
      const res = await fetch('/works.json');
      const works = (await res.json()) as Work[];
      if (workId) {
        const found = works.find((a) => a.filename === workId) || null;
        setWork(found);
        if (found) {
          const mdRes = await fetch(`/works/${found.filename}.md`);
          setMarkdownContent(await mdRes.text());
        }
      }
    };
    fetchWork();
  }, [workId]);

  return (
    <>
      <Header />

      {work ? (
        <>
          <Helmet>
            <title>{`${work.title} - 修道物理班`}</title>
            <meta property="og:title" content={`${work.title} - 修道物理班`} />
            <meta name="twitter:title" content={`${work.title} - 修道物理班`} />
          </Helmet>

          <section className="border-b border-slate-200 bg-white">
            <div className="section-shell py-14">
              <p className="section-eyebrow text-slate-500">Work</p>
              <h1 className="section-heading">{work.title}</h1>
              <p className="section-subtitle mt-4 max-w-3xl">{work.subtitle}</p>
              <p className="mt-4 text-sm text-slate-500">{`作者: ${work.author} / 作成日: ${new Date(
                Date.parse(work.date)
              ).toLocaleDateString()}`}</p>
            </div>
          </section>

          <section className="section-shell pb-16 pt-8">
            <div className="card-surface px-6 py-8 sm:px-10">
              <div className="markdown flex-grow">
                {markdownContent && (
                  <RemarkMarkdown
                    remarkPlugins={[remarkBreaks, remarkGfm, remarkHtml, remarkRehype, remarkMath]}
                    rehypePlugins={[rehypeKatex, rehypeRaw]}>
                    {markdownContent}
                  </RemarkMarkdown>
                )}
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="section-shell py-20">
          <div className="card-surface px-8 py-10 text-center">
            <h2 className="text-3xl font-semibold text-slate-900">{'該当する作品が見つかりませんでした。'}</h2>
            <p className="mt-3 text-slate-600">{'URLをご確認の上、作品一覧に戻って再度お探しください。'}</p>
            <a
              className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-base font-semibold text-white"
              href="/works">
              {'作品一覧に戻る'}
            </a>
          </div>
        </section>
      )}
    </>
  );
};

export default WorkPage;
