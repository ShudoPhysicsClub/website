import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';

import Header from '@/components/Header';
import HeaderSP from './components/HeaderSP';
import Footer from './components/Footer';

import Index from './pages/Index';
import Articles from './pages/Articles';
import ArticlePage from './pages/ArticlePage';
import Works from './pages/Works';
import WorkPage from './pages/WorkPage';
import WIP from './pages/WIP';
import _404 from './pages/404';

import { mediaQuery, UseMediaQuery } from './hooks/UseMediaQuery';
import { isSmartPhone } from './userAgent';

function App() {
  const isSmartphone = isSmartPhone() || UseMediaQuery(mediaQuery.smartphone);

  return (
    <BrowserRouter>
      <Helmet>
        <meta name="og:description" content="修道物理班公式ホームページ" />
        <meta property="og:image" content="/icon.svg" />
        <meta name="theme-color" content="#1E90FF" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="shudo_buturi" />
        <meta name="twitter:description" content="修道物理班公式ホームページ" />
      </Helmet>
      {isSmartphone ? <HeaderSP /> : <Header />}
      <main className="main-contents">
        <Routes>
          <Route path="/" element={<Index title="修道物理班へようこそ" />} />
          <Route path="/articles" element={<Articles title="記事一覧" />} />
          <Route path="/article/:articleId" element={<ArticlePage />} />
          <Route path="/works" element={<Works title="作品一覧" />} />
          <Route path="/work/:workId" element={<WorkPage />} />
          <Route path="/members" element={<WIP title="班員 (現在整備中)" />} />
          <Route path="*" element={<_404 title="お探しのページは見つかりませんでした。" />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
