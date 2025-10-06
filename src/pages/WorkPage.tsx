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
import { isSmartPhone } from '@/userAgent';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import HeaderSP from '@/components/HeaderSP';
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

  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <>
      {isSmartphone ? <HeaderSP /> : <Header isMainPage={false} />}

      <div className="container mx-auto p-4 max-w-5xl">
        {work ? (
          <>
            <Helmet>
              <title>{`${work.title} - 修道物理班`}</title>
              <meta property="og:title" content={`${work.title} - 修道物理班`} />
              <meta name="twitter:title" content={`${work.title} - 修道物理班`} />
            </Helmet>
            <h1 className="text-3xl font-bold mb-4">{work.title}</h1>
            <p className="text-gray-600 mb-2">{`作者: ${work.author} / 作成日: ${new Date(Date.parse(work.date)).toLocaleDateString()}`}</p>
            <div className="markdown flex-grow">
              {markdownContent && (
                <RemarkMarkdown
                  remarkPlugins={[remarkBreaks, remarkGfm, remarkHtml, remarkRehype, remarkMath]}
                  rehypePlugins={[rehypeKatex, rehypeRaw]}>
                  {markdownContent}
                </RemarkMarkdown>
              )}
            </div>
          </>
        ) : (
          <p>{'該当する作品が見つかりませんでした。'}</p>
        )}
      </div>
    </>
  );
};

export default WorkPage;
