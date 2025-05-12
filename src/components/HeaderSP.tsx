import { useState } from 'react';
import { BsList } from 'react-icons/bs';
import { v4 as uuidv4 } from 'uuid';
import { motion } from 'motion/react';
import { items, icons } from '@/data/header';
import { useNavigate } from 'react-router-dom';

const HeaderSP = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const navigate = useNavigate();

  const switchMenuState = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full text-black p-4 shadow-md fixed top-0 left-0 z-30 bg-transparent backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img className="cursor-pointer" src="/logo.svg" height="170px" width="170px" alt="" onClick={() => navigate('/')} />
        <BsList size={30} onClick={switchMenuState} />
      </div>
      {isMenuOpen ? (
        <div className={'space-x-8 pt-[5px] container'}>
          {items.map((item) => (
            <motion.div key={uuidv4()} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
              <a className="inline-flex" rel="noopener noreferrer" href={item.link}>
                <div className="mr-[2px] pt-[5px]">{item.icon}</div>
                <p>{item.name}</p>
              </a>
            </motion.div>
          ))}
          {icons.map((item) => (
            <motion.div key={uuidv4()} className="tab text-lg" whileHover={{ scale: 1.1, type: 'keyframes' }}>
              <a className="inline-flex" rel="noopener noreferrer" target={item.newTab ? '_blank' : ''} href={item.link}>
                <div className="mr-[2px] pt-[5px]">{item.icon}</div>
              </a>
            </motion.div>
          ))}
        </div>
      ) : (
        <></>
      )}
    </header>
  );
};

export default HeaderSP;
