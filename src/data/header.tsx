import { ReactElement } from 'react';
import { BsTwitterX, BsGithub, BsPeople, BsBriefcase, BsNewspaper } from 'react-icons/bs';
import { BiHome } from 'react-icons/bi';

const items: { name: string; link: string; icon: ReactElement }[] = [
  {
    name: 'HOME',
    link: '/',
    icon: <BiHome />
  },
  {
    name: 'ARTICLES',
    link: '/articles',
    icon: <BsNewspaper />
  },
  {
    name: 'WORKS',
    link: '/works',
    icon: <BsBriefcase />
  },
  {
    name: 'MEMBERS',
    link: '/members',
    icon: <BsPeople />
  },
  {
    name: '',
    link: 'https://x.com/shudo_buturi',
    icon: <BsTwitterX />
  },
  {
    name: '',
    link: 'https://github.com/ShudoPhysicsClub',
    icon: <BsGithub />
  }
];

export default items;
