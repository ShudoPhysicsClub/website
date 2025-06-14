import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import RemarkMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import remarkHtml from 'remark-html';
import remarkRehype from 'remark-rehype';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from "rehype-raw";
import '@/styles/markdown.css';
import Work from '@/data/works';

const WorkPage = () => {
  const { workId } = useParams<{ workId: string }>();
  const [work, setWork] = useState<Work | null>(null);
  const [markdownContent, setMarkdownContent] = useState<string | null>(null);

  useEffect(() => {
    readWorks();
  }, []);

  const readWorks = async () => {
    const filename = `/works.json`;
    const res = await fetch(filename);
    const text = await res.text();
    const json = JSON.parse(text) as Work[];

    if (workId) {
      const foundWork = json.find((a) => a.filename === workId);
      setWork(foundWork || null);
      if (foundWork) {
        readMarkdown(foundWork);
      }
    }
  };

  const readMarkdown = async (work: Work) => {
    const filename = `/works/${work.filename}.md`;
    const res = await fetch(filename);
    const text = await res.text();
    setMarkdownContent(text);
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl mt-[10dvh]">
      {work ? (
        <>
          <title>{`${work.title} - 修道物理班`}</title>
          <meta property="og:title" content={`${work.title} - 修道物理班`} />
          <meta name="twitter:title" content={`${work.title} - 修道物理班`} />

          <h1 className="text-3xl font-bold mb-4">{work.title}</h1>
          <p className="text-gray-600 mb-2">{`作者: ${work.author} / 作成日: ${new Date(Date.parse(work.date)).toLocaleDateString()}`}</p>
          <div className="markdown flex-grow">
            {markdownContent && (
              <RemarkMarkdown remarkPlugins={[remarkBreaks, remarkGfm, remarkHtml, remarkRehype, remarkMath]} rehypePlugins={[rehypeKatex, rehypeRaw]}>
                {markdownContent}
              </RemarkMarkdown>
            )}
          </div>
        </>
      ) : (
        <p>{'該当する作品が見つかりませんでした。'}</p>
      )}
    </div>
  );
};

export default WorkPage;
