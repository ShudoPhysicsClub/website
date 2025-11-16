import { icons, items } from '@/data/header';
import { useNavigate } from 'react-router-dom';

const Header = ({ isMainPage }: { isMainPage: boolean }) => {
  const navigate = useNavigate();

  return (
    <header
      className={
        isMainPage
          ? 'w-full text-black p-4 shadow-md fixed top-0 left-0 z-30 bg-transparent backdrop-blur-md'
          : 'w-full text-black p-4 shadow-md bg-transparent backdrop-blur-md'
      }>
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
