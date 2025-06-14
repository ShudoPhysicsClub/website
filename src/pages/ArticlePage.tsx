import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import RemarkMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import remarkHtml from 'remark-html';
import remarkRehype from 'remark-rehype';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import Article from '@/data/articles';
import '@/styles/markdown.css';

const ArticlePage = () => {
  const { articleId } = useParams<{ articleId: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [markdownContent, setMarkdownContent] = useState<string | null>(null);

  useEffect(() => {
    readArticles();
  }, []);

  const readArticles = async () => {
    const filename = `/articles.json`;
    const res = await fetch(filename);
    const text = await res.text();
    const json = JSON.parse(text) as Article[];

    if (articleId) {
      const foundArticle = json.find((a) => a.filename === articleId);
      setArticle(foundArticle || null);
      if (foundArticle) {
        readMarkdown(foundArticle);
      }
    }
  };

  const readMarkdown = async (article: Article) => {
    const filename = `/articles/${article.filename}.md`;
    const res = await fetch(filename);
    const text = await res.text();
    setMarkdownContent(text);
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl mt-[10dvh]">
      {article ? (
        <>
          <title>{`${article.title} - 修道物理班`}</title>
          <meta property="og:title" content={`${article.title} - 修道物理班`} />
          <meta name="twitter:title" content={`${article.title} - 修道物理班`} />

          <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
          <p className="text-gray-600 mb-2">
            著者: {article.author} / 作成日: {new Date(Date.parse(article.date)).toLocaleDateString()}
          </p>
          <div className="markdown flex-grow">
            {markdownContent && (
              <RemarkMarkdown remarkPlugins={[remarkBreaks, remarkGfm, remarkHtml, remarkRehype, remarkMath]} rehypePlugins={[rehypeKatex]}>
                {markdownContent}
              </RemarkMarkdown>
            )}
          </div>
        </>
      ) : (
        <p>記事が見つかりませんでした。</p>
      )}
    </div>
  );
};

export default ArticlePage;
