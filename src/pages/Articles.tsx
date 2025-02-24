import { v4 as uuid } from 'uuid';
import { useState, useEffect } from 'react';
import { articles, Article } from '@/data/articles';
import RemarkMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import '@/styles/scrollbar.css';
import { useNavigate } from 'react-router-dom';

const Articles = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [markdownContent, setMarkdownContent] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<string>('date');
  const [sortOrder, setSortOrder] = useState<string>('asc');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const navigate = useNavigate();

  const handleArticleClick = (article: Article) => {
    navigate(`/article/${article.filename}`);
  };

  const closeModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setSelectedArticle(null);
      setMarkdownContent(null);
    }, 300); // アニメーションの時間と一致させる
  };

  const truncateContent = (content: string) => {
    return content.length > 50 ? content.substring(0, 50) + '...' : content;
  };

  const readMarkdown = async (article: Article) => {
    const filename = '/articles/' + article?.filename + '.md';
    const res = await fetch(filename);
    const text = await res.text();
    setMarkdownContent(text);
  };

  const sortArticles = (articles: Article[]) => {
    const sortedArticles = [...articles];
    return sortedArticles.sort((a, b) => {
      let comparison = 0;
      if (sortKey === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortKey === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else if (sortKey === 'filename') {
        comparison = a.filename.localeCompare(b.filename);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  };

  const filterArticles = (articles: Article[]) => {
    return articles.filter((article) => {
      const query = searchQuery.toLowerCase();
      return article.title.toLowerCase().includes(query) || article.filename.toLowerCase().includes(query);
    });
  };

  useEffect(() => {
    if (selectedArticle) {
      readMarkdown(selectedArticle);
    }
  }, [selectedArticle]);

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <title>記事 - 修道物理班</title>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">記事一覧</h1>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border p-2 rounded mr-2"
          />
          <select
            value={`${sortKey}-${sortOrder}`}
            onChange={(e) => {
              const [key, order] = e.target.value.split('-');
              setSortKey(key);
              setSortOrder(order);
            }}
            className="border p-2 rounded">
            <option value="date-asc">作成日 昇順</option>
            <option value="date-desc">作成日 降順</option>
            <option value="title-asc">タイトル 昇順</option>
            <option value="title-desc">タイトル 降順</option>
            <option value="filename-asc">ファイル名 昇順</option>
            <option value="filename-desc">ファイル名 降順</option>
          </select>
        </div>
      </div>
      <ul className="space-y-4">
        {sortArticles(filterArticles(articles)).map((article) => (
          <li key={uuid()} className="p-4 border rounded shadow cursor-pointer" onClick={() => handleArticleClick(article)}>
            <h2 className="text-2xl font-semibold">{article.title}</h2>
            <p className="mt-2 text-gray-700">{truncateContent(article.subtitle)}</p>
          </li>
        ))}
      </ul>

      {selectedArticle && (
        <div className="fixed inset-0 flex items-center justify-center">
          <div
            className={`bg-white p-8 rounded shadow-lg max-w-3xl w-full h-[70vh] z-10 flex flex-col transition-transform transform ${isClosing ? 'animate-modal-close' : 'animate-modal'}`}>
            <h2 className="text-2xl font-bold mb-4">{selectedArticle.title}</h2>
            <div className="flex-grow overflow-y-scroll custom-scrollbar">
              {markdownContent && <RemarkMarkdown rehypePlugins={[remarkGfm]}>{markdownContent}</RemarkMarkdown>}
            </div>
            <button onClick={closeModal} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">
              閉じる
            </button>
          </div>
          <div className={`fixed inset-0 ${isClosing ? 'animate-backdrop-close' : 'animate-backdrop'}`}></div>
        </div>
      )}
    </div>
  );
};

export default Articles;
