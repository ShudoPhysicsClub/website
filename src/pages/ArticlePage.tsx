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
import Header from '@/components/Header';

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

  return (
    <>
      <Header />
      {article ? (
        <>
          <Helmet>
            <title>{`${article.title} - 修道物理班`}</title>
            <meta property="og:title" content={`${article.title} - 修道物理班`} />
            <meta name="twitter:title" content={`${article.title} - 修道物理班`} />
          </Helmet>

          <section className="border-b border-slate-200 bg-white">
            <div className="section-shell py-14">
              <p className="section-eyebrow text-slate-500">Article</p>
              <h1 className="section-heading">{article.title}</h1>
              <p className="section-subtitle mt-4 max-w-3xl">{article.subtitle}</p>
              <p className="mt-4 text-sm text-slate-500">{`著者: ${article.author} / 作成日: ${new Date(
                Date.parse(article.date)
              ).toLocaleDateString()}`}</p>
            </div>
          </section>

          <section className="section-shell pb-16 pt-8">
            <div className="card-surface px-6 py-8 sm:px-10">
              <div className="markdown flex-grow">
                {markdownContent && (
                  <RemarkMarkdown remarkPlugins={[remarkBreaks, remarkGfm, remarkHtml, remarkRehype, remarkMath]} rehypePlugins={[rehypeKatex]}>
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
            <h2 className="text-3xl font-semibold text-slate-900">{'記事が見つかりませんでした。'}</h2>
            <p className="mt-3 text-slate-600">{'URLをご確認の上、一覧ページに戻って再度お探しください。'}</p>
            <a
              className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-base font-semibold text-white"
              href="/articles">
              {'記事一覧に戻る'}
            </a>
          </div>
        </section>
      )}
    </>
  );
};

export default ArticlePage;
