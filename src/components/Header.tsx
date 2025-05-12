import { v4 as uuidv4 } from 'uuid';
import { motion } from 'motion/react';
import { icons, items } from '@/data/header';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full text-black p-4 shadow-md sticky top-0 left-0 z-30 bg-transparent backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img className='cursor-pointer' src="/logo.svg" height="170px" width="170px" alt="" onClick={() => navigate('/')} />
        <nav>
          <ul className="flex space-x-8 pt-[5px]">
            {items.map((item) => (
              <motion.li key={uuidv4()} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
                <a className="inline-flex" rel="noopener noreferrer" href={item.link}>
                  <div className="mr-1 pt-[5px]">{item.icon}</div>
                  <p>{item.name}</p>
                </a>
              </motion.li>
            ))}
            {icons.map((item) => (
              <motion.li key={uuidv4()} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
                <a className="inline-flex" rel="noopener noreferrer" href={item.link}>
                  <div className="mr-1 pt-[5px]">{item.icon}</div>
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
