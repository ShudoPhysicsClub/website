import { ReactElement } from 'react';
import { BsTwitterX, BsGithub, BsPeople, BsBriefcase, BsNewspaper } from 'react-icons/bs';
import { BiHome } from 'react-icons/bi';

export const items: { name: string; link: string; icon: ReactElement }[] = [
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
  }
];

export const icons: { link: string; icon: ReactElement, newTab: boolean }[] = [
  {
    link: 'https://x.com/shudo_buturi',
    icon: <BsTwitterX />,
    newTab: true
  },
  {
    link: 'https://github.com/ShudoPhysicsClub',
    icon: <BsGithub />,
    newTab: true
  }
];
