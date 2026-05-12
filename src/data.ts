import { Product, BlogPost, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Canterbury Speed Infinite Elite',
    description: 'Ultra-lightweight boots designed for backline speedsters. Exceptional grip on soft ground.',
    price: 2499.00,
    currency: 'R',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    category: 'Rugby Boots',
    rating: 5,
    affiliateUrl: '#',
    isTrending: true
  },
  {
    id: '2',
    title: 'Impact Custom Vented Scrum Cap',
    description: 'The ultimate protection for the modern forward. Maximum ventilation and impact absorption.',
    price: 850.00,
    currency: 'R',
    image: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800',
    category: 'Scrum Caps',
    rating: 4,
    affiliateUrl: '#'
  },
  {
    id: '3',
    title: 'Gilbert G-TR4000 Training Ball',
    description: 'The standard for club rugby training. Durable grip and consistent flight path.',
    price: 450.00,
    currency: 'R',
    image: 'https://images.unsplash.com/photo-1629133170725-780962ae3493?auto=format&fit=crop&q=80&w=800',
    category: 'Equipment',
    rating: 5,
    affiliateUrl: '#',
    isTrending: true
  },
  {
    id: '4',
    title: 'Optimum Nutrition Gold Standard Whey',
    description: 'Post-match recovery at its best. 24g of high-quality protein per serving.',
    price: 1200.00,
    currency: 'R',
    image: 'https://images.unsplash.com/photo-1593094276947-2278b97bc32c?auto=format&fit=crop&q=80&w=800',
    category: 'Supplements',
    rating: 5,
    affiliateUrl: '#'
  },
  {
    id: '5',
    title: 'Springboks Official Home Jersey',
    description: 'Wear the green and gold with pride. Latest 2024 design with performance tech.',
    price: 1599.00,
    currency: 'R',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
    category: 'Rugby Jerseys',
    rating: 5,
    affiliateUrl: '#',
    isEditorPick: true
  },
  {
    id: '6',
    title: 'Hyperice Hypervolt 2 Pro',
    description: 'Professional grade percussion massage for deep tissue recovery. Essential for Sunday mornings.',
    price: 6500.00,
    currency: 'R',
    image: 'https://images.unsplash.com/photo-1616124619460-ff5ed89935d1?auto=format&fit=crop&q=80&w=800',
    category: 'Recovery Gear',
    rating: 5,
    affiliateUrl: '#',
    isTrending: true
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Best Rugby Boots for Wet Cape Town Winter Fields',
    excerpt: 'We tested the top 5 soft ground boots on the muddiest fields in the Western Province.',
    content: 'Full content here...',
    image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80&w=800',
    author: 'Rugby Rush Editor',
    date: 'May 10, 2024',
    slug: 'best-boots-wet-fields'
  },
  {
    id: '2',
    title: 'Why Club Rugby Players are Switching to Magnesium Recovery',
    excerpt: 'Is the hype real? We look at the science behind the most popular supplement in the locker room.',
    content: 'Full content here...',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    author: 'Dr. Scrum',
    date: 'May 08, 2024',
    slug: 'magnesium-recovery-guide'
  },
  {
    id: '3',
    title: '5 Exercises to Improve Your Clean-Out Power',
    excerpt: 'Dominate the breakdown with these strength and explosive movements from Western Province trainers.',
    content: 'Full content here...',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    author: 'Coach Thabo',
    date: 'May 05, 2024',
    slug: 'breakdown-power-workout'
  }
];
