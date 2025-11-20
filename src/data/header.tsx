import { ReactElement } from 'react';
import { BsTwitterX, BsGithub, /*BsPeople,*/ BsBriefcase, BsNewspaper } from 'react-icons/bs';

export const items: { name: string; jp: string; link: string; icon: ReactElement }[] = [
  {
    name: 'ARTICLES',
    jp: '記事',
    link: '/articles',
    icon: <BsNewspaper size={'30'} />
  },
  {
    name: 'WORKS',
    jp: '作品紹介',
    link: '/works',
    icon: <BsBriefcase size={'30'} />
  }
  // {
  //   name: 'MEMBERS',
  //   jp: 'メンバー',
  //   link: '/members',
  //   icon: <BsPeople size={'30'} />
  // }
];

export const icons: { link: string; icon: ReactElement; newTab: boolean }[] = [
  {
    link: 'https://x.com/shudo_buturi',
    icon: <BsTwitterX size={'25'} />,
    newTab: true
  },
  {
    link: 'https://github.com/ShudoPhysicsClub',
    icon: <BsGithub size={'25'} />,
    newTab: true
  }
];
