import { useEffect, useState } from 'react';
import { icons, items } from '@/data/header';
import { BsList, BsXLg } from 'react-icons/bs';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { mediaQuery, UseMediaQuery } from '@/hooks/UseMediaQuery';
import { isSmartPhone } from '@/userAgent';

type HeaderProps = {
  isMainPage?: boolean;
};

const getExternalLabel = (link: string) => {
  const lowerLink = link.toLowerCase();
  if (lowerLink.includes('twitter')) return 'Twitter';
  if (lowerLink.includes('github')) return 'GitHub';
  return 'External link';
};

const Header = ({ isMainPage = false }: HeaderProps) => {
  const mediaSmartphone = UseMediaQuery(mediaQuery.smartphone);
  const [uaSmartphone, setUaSmartphone] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setUaSmartphone(isSmartPhone());
  }, []);

  const isSmartphone = mediaSmartphone || uaSmartphone;

  useEffect(() => {
    if (!isSmartphone) {
      setIsMenuOpen(false);
    }
  }, [isSmartphone]);

  const headerClass = isMainPage
    ? 'fixed top-0 left-0 right-0 z-40 border-b border-slate-200 bg-white/95 text-slate-900 backdrop-blur'
    : 'sticky top-0 z-30 border-b border-slate-200 bg-white text-slate-900';

  const handleMenuToggle = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const desktopNav = (
    <nav aria-label="主要ナビゲーション">
      <ul className="flex items-center gap-4 text-sm font-medium text-slate-600">
        {items.map((item) => (
          <li key={item.link}>
            <a
              className="inline-flex items-center gap-3 rounded-full px-3 py-2 transition hover:bg-slate-100"
              rel="noopener noreferrer"
              href={item.link}>
              <span className="text-slate-500">{item.icon}</span>
              <span className="flex flex-col leading-tight text-slate-900">
                <span className="text-xs text-slate-400">{item.jp}</span>
                <span className="text-base font-semibold">{item.name}</span>
              </span>
            </a>
          </li>
        ))}
        {icons.map((item) => (
          <li key={item.link}>
            <a
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:text-slate-900"
              rel="noopener noreferrer"
              target={item.newTab ? '_blank' : undefined}
              href={item.link}
              aria-label={getExternalLabel(item.link)}>
              <div className="flex items-center">{item.icon}</div>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <header className={`${headerClass} py-2`}>
      {isSmartphone && isMenuOpen && <div className="fixed inset-0 z-20 bg-black/20" onClick={closeMenu} />}
      <div className="section-shell relative flex h-16 items-center justify-between gap-4">
        <button type="button" className="flex items-center gap-4" onClick={() => navigate('/')} aria-label="トップページに戻る">
          <img src="/logo.svg" height="120" width="120" alt="修道物理班 ロゴ" className="h-12 w-auto sm:h-14" />
        </button>
        {isSmartphone ? (
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-2xl text-slate-700 transition"
            onClick={handleMenuToggle}>
            {isMenuOpen ? <BsXLg size={20} /> : <BsList size={26} />}
          </button>
        ) : (
          desktopNav
        )}
        {isSmartphone && (
          <motion.nav
            initial={false}
            animate={isMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            style={{ pointerEvents: isMenuOpen ? 'auto' : 'none' }}
            className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 px-4">
            <div className="card-surface overflow-hidden">
              <div className="px-5 py-4">
                <p className="section-eyebrow text-slate-400">Menu</p>
                <p className="mt-1 text-xl font-semibold text-slate-900">修道物理班</p>
              </div>
              <ul className="divide-y divide-slate-100">
                {items.map((item) => (
                  <li key={item.link}>
                    <a
                      className="flex items-center justify-between px-5 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-50"
                      rel="noopener noreferrer"
                      href={item.link}
                      onClick={closeMenu}>
                      <span className="flex items-center gap-3">
                        <span className="text-slate-500">{item.icon}</span>
                        <span>{item.name}</span>
                      </span>
                      <span className="text-xs text-slate-400">{item.jp}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-center gap-5 px-5 py-4">
                {icons.map((item) => (
                  <a
                    key={item.link}
                    className="rounded-full border border-slate-200 p-3 text-slate-600 transition hover:text-slate-900"
                    rel="noopener noreferrer"
                    target={item.newTab ? '_blank' : undefined}
                    href={item.link}
                    aria-label={getExternalLabel(item.link)}
                    onClick={closeMenu}>
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  );
};

export default Header;
