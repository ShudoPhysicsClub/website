import Header from '@/components/Header';
import Footer from './components/Footer';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Articles from './pages/Articles';
import ArticlePage from './pages/ArticlePage';
import WIP from './pages/WIP';
import _404 from './pages/404';

function App() {
  return (
    <>
      <Header />

      <main className='main-contents mb-[10vh]'>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/article/:articleId" element={<ArticlePage />} />
            <Route path="/works" element={<WIP />} />
            <Route path="/members" element={<WIP />} />
            <Route path="*" element={<_404 />} />
          </Routes>
        </BrowserRouter>
      </main>

      <Footer />
    </>
  );
}

export default App;
