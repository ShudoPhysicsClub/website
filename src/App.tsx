import Header from '@/components/Header';
import Footer from './components/Footer';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Articles from './pages/Articles';
import ArticlePage from './pages/ArticlePage';
import WIP from './pages/WIP';

function App() {
  return (
    <>
      <Header />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/article/:articleId" element={<ArticlePage />} />
          <Route path="/works" element={<WIP />} />
          <Route path="/members" element={<WIP />} />
        </Routes>
      </BrowserRouter>

      <Footer />
    </>
  );
}

export default App;
