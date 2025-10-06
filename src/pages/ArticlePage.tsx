import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import RemarkMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import { Helmet } from 'react-helmet';
import Article from '@/data/articles';
import '@/styles/markdown.css';
import { isSmartPhone } from '@/userAgent';
import HeaderSP from '@/components/HeaderSP';
import Header from '@/components/Header';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';

const ArticlePage = () => {
  const { articleId } = useParams<{ articleId: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [markdownContent, setMarkdownContent] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticle = async () => {
      const res = await fetch('/articles.json');
      const articles = (await res.json()) as Article[];
      if (articleId) {
        const found = articles.find((a) => a.filename === articleId) || null;
        setArticle(found);
        if (found) {
          const mdRes = await fetch(`/articles/${found.filename}.md`);
          setMarkdownContent(await mdRes.text());
        }
      }
    };
    fetchArticle();
  }, [articleId]);

  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <>
      {isSmartphone ? <HeaderSP /> : <Header isMainPage={false} />}
      <div className="container mx-auto p-4 max-w-5xl">
        {article ? (
          <>
            <Helmet>
              <title>{`${article.title} - 修道物理班`}</title>
              <meta property="og:title" content={`${article.title} - 修道物理班`} />
              <meta name="twitter:title" content={`${article.title} - 修道物理班`} />
            </Helmet>
            <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
            <p className="text-gray-600 mb-2">{`著者: ${article.author} / 作成日: ${new Date(Date.parse(article.date)).toLocaleDateString()}`}</p>
            <div className="markdown flex-grow">
              {markdownContent && (
                <RemarkMarkdown remarkPlugins={[remarkBreaks, remarkGfm, remarkHtml, remarkRehype, remarkMath]} rehypePlugins={[rehypeKatex]}>
                  {markdownContent}
                </RemarkMarkdown>
              )}
            </div>
          </>
        ) : (
          <p>{'記事が見つかりませんでした。'}</p>
        )}
      </div>
    </>
  );
};

export default ArticlePage;
