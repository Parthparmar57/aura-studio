
import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding',
    description: 'Capturing the quiet anticipation and raw intimacy before your big day.',
    imageUrl: 'https://picsum.photos/id/1011/1600/1200'
  },
  {
    id: 'wedding',
    title: 'Wedding',
    description: 'Timeless cinematic coverage of every heartbeat and joyous tear.',
    imageUrl: 'https://picsum.photos/id/1012/1600/1200'
  },
  {
    id: 'concert',
    title: 'Concert / Event',
    description: 'The energy of the stage, frozen in high-contrast brilliance.',
    imageUrl: 'https://picsum.photos/id/1015/1600/1200'
  },
  {
    id: 'maternity',
    title: 'Maternity',
    description: 'Celebrating the divine transition into motherhood through soft, natural light.',
    imageUrl: 'https://picsum.photos/id/1016/1600/1200'
  },
  {
    id: 'corporate',
    title: 'Corporate',
    description: 'Professional visual identities that tell the human story behind the brand.',
    imageUrl: 'https://picsum.photos/id/1018/1600/1200'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Echoes of Dawn',
    category: 'Maternity',
    imageUrl: 'https://picsum.photos/id/1019/1200/1600',
    description: 'A series documenting the serene mornings of expecting mothers in natural landscapes.'
  },
  {
    id: '02',
    title: 'Urban Rhythm',
    category: 'Concert',
    imageUrl: 'https://picsum.photos/id/1021/1200/1600',
    description: 'Monochrome captures of Tokyo’s underground music scene.'
  },
  {
    id: '03',
    title: 'Wild Heart',
    category: 'Wedding',
    imageUrl: 'https://picsum.photos/id/1022/1200/1600',
    description: 'An elopement journey through the misty mountains of the Pacific Northwest.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Aura didn't just take photos; they captured the invisible threads of our relationship.",
    author: 'Elena & Mark',
    role: 'Newlyweds',
    bgImageUrl: 'https://picsum.photos/id/1024/1600/900'
  },
  {
    id: '2',
    quote: "The visual narrative they crafted for our brand launch exceeded every expectation.",
    author: 'Julian Vane',
    role: 'CEO, Nexus',
    bgImageUrl: 'https://picsum.photos/id/1025/1600/900'
  }
];
