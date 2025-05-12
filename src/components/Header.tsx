import { v4 as uuidv4 } from 'uuid';
import { icons, items } from '@/data/header';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full text-black p-4 shadow-md sticky top-0 left-0 z-30 bg-transparent backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="cursor-pointer">
          <img src="/logo.svg" height="170px" width="170px" alt="" onClick={() => navigate('/')} />
        </div>
        <nav>
          <ul className="flex space-x-8">
            {items.map((item) => (
              <a key={uuidv4()} className="inline-flex tab text-lg hover:text-gray-500 transition" rel="noopener noreferrer" href={item.link}>
                <div className="mr-1 pt-[5px]">{item.icon}</div>
                <p>{item.name}</p>
              </a>
            ))}
            {icons.map((item) => (
              <a key={uuidv4()} className="inline-flex tab text-lg hover:text-gray-500 transition" rel="noopener noreferrer" href={item.link}>
                <div className="mr-1 pt-[5px]">{item.icon}</div>
              </a>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
