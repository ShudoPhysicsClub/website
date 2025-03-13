import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import RemarkMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { articles, Article } from '@/data/articles';
import '@/styles/markdown.css';

const ArticlePage = () => {
  const { articleId } = useParams<{ articleId: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [markdownContent, setMarkdownContent] = useState<string | null>(null);

  useEffect(() => {
    if (articleId) {
      const foundArticle = articles.find((a) => a.filename === articleId);
      setArticle(foundArticle || null);
    }
  }, [articleId]);

  useEffect(() => {
    if (article) {
      readMarkdown(article);
    }
  }, [article]);

  const readMarkdown = async (article: Article) => {
    const filename = '/articles/' + article?.filename + '.md';
    const res = await fetch(filename);
    const text = await res.text();
    setMarkdownContent(text);
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      {article ? (
        <>
          <title>{`${article.title} - 修道物理班`}</title>
          <meta content={`${article.title} - 修道物理班`} property="og:title" />

          <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
          <p className="text-gray-600 mb-2">
            著者: {article.author} / 作成日: {article.date.toLocaleDateString()}
          </p>
          <div className="markdown flex-grow">
            {markdownContent && <RemarkMarkdown rehypePlugins={[remarkGfm]}>{markdownContent}</RemarkMarkdown>}
          </div>
        </>
      ) : (
        <p>記事が見つかりませんでした。</p>
      )}
    </div>
  );
};

export default ArticlePage;
