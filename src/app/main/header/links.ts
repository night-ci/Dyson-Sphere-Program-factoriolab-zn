import { IconDefinition } from '@fortawesome/angular-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faFilePen } from '@fortawesome/free-solid-svg-icons';

interface Link {
  text: string;
  icon: IconDefinition;
  href: string;
}

export const headerLinks: Link[] = [
  {
    text: 'header.source',
    icon: faGithub,
    href: 'https://github.com/night-ci/Dyson-Sphere-Program-factoriolab-zn',
  },
  {
    text: 'header.editor',
    icon: faFilePen,
    href: '/editor',
  },
];
