import config from '~/config.json';

export const navLinks = [
  {
    label: 'Home',
    pathname: '/#intro',
  },
  {
    label: 'About',
    pathname: '/#about',
  },
  {
    label: 'Experience',
    pathname: '/#experience',
  },
  {
    label: 'Education',
    pathname: '/#education',
  },
  {
    label: 'Projects',
    pathname: '/#projects',
  },
  {
    label: 'Contact',
    pathname: '/#contact',
  },
];

export const socialLinks = [
  {
    label: 'GitHub',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    url: config.linkedinUrl,
    icon: 'link',
  },
];
