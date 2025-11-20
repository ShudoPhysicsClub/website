import { useState } from 'react';
import { icons, items } from '@/data/header';
import { BsList } from 'react-icons/bs';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

type HeaderProps = {
  isMainPage?: boolean;
  isSmartphone?: boolean;
};

const Header = ({ isMainPage = false, isSmartphone = false }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  // スマホ用メニュー切り替え
  const switchMenuState = () => setIsMenuOpen((v) => !v);

  // クラス名分岐
  const headerClass = isMainPage
    ? 'w-full text-black p-4 shadow-md fixed top-0 left-0 z-30 bg-transparent backdrop-blur-md'
    : 'w-full text-black p-4 shadow-md bg-transparent backdrop-blur-md';

  if (isSmartphone) {
    return (
      <header className={headerClass}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <img className="cursor-pointer" src="/logo.svg" height="170px" width="170px" alt="" onClick={() => navigate('/')} />
          <BsList size={30} onClick={switchMenuState} />
        </div>
        {isMenuOpen && (
          <div className="space-x-8 pt-[5px] container">
            {items.map((item) => (
              <motion.div key={item.link} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
                <a className="inline-flex" rel="noopener noreferrer" href={item.link}>
                  <div className="mr-[2px] pt-[5px]">{item.icon}</div>
                  <p>{item.name}</p>
                </a>
              </motion.div>
            ))}
            {icons.map((item) => (
              <motion.div key={item.link} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
                <a className="inline-flex" rel="noopener noreferrer" target={item.newTab ? '_blank' : undefined} href={item.link}>
                  <div className="mr-[2px] pt-[5px]">{item.icon}</div>
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </header>
    );
  }

  // PC用
  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="cursor-pointer">
          <img src="/logo.svg" height="170px" width="170px" alt="" onClick={() => navigate('/')} />
        </div>
        <nav>
          <ul className="flex space-x-8 items-center">
            {items.map((item) => (
              <li key={item.link}>
                <a className="inline-flex tab text-lg hover:text-gray-500 transition" rel="noopener noreferrer" href={item.link}>
                  <div className="mr-1 flex items-center">{item.icon}</div>
                  <div className="ml-[7px] flex flex-col">
                    <p className="text-2xl">{item.jp}</p>
                    <p className="text-xl">{item.name}</p>
                  </div>
                </a>
              </li>
            ))}
            {icons.map((item) => (
              <li key={item.link}>
                <a className="inline-flex tab text-lg hover:text-gray-500 transition" rel="noopener noreferrer" href={item.link}>
                  <div className="mr-1 flex items-center">{item.icon}</div>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
