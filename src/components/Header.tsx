import { v4 as uuidv4 } from 'uuid';
import { motion } from 'motion/react';
import header from '@/data/header';

const Header = () => {
  return (
    <header className="text-black p-4 shadow-md sticky top-0 left-0 z-30 bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* <h1 className="select-none font-bold text-xl"></h1> */}
        <img src="/logo.svg" height="200px" width="200px" alt="" />
        <nav>
          <ul className="flex space-x-8 pt-[5px]">
            {header.map((item) => (
              <motion.li key={uuidv4()} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
                <a className="inline-flex" rel="noopener noreferrer" href={item.link}>
                  {/* <img className="mr-1" height="24px" width="24px" src={icon}></img> */}
                  <div className="mr-1 pt-[5px]">{item.icon}</div>
                  <p>{item.name}</p>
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
