import { Product } from '../context/CartContext';

export const products: Product[] = [
  {
    id: '1',
    name: 'Sequoia Blue Headphones',
    price: 299,
    image: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Headphones',
    rating: 4.8,
    reviews: 1247,
    colors: ['blue', 'black', 'white'],
    description: 'Premium wireless headphones with crystal clear sound quality and active noise cancellation.',
    features: ['Active Noise Cancellation', '30-hour battery life', 'Wireless charging', 'Premium materials']
  },
  {
    id: '2',
    name: 'New Gen X-Bud',
    price: 199,
    image: 'https://images.pexels.com/photos/3755021/pexels-photo-3755021.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Earbuds',
    rating: 4.6,
    reviews: 892,
    colors: ['black', 'white', 'red'],
    description: 'Next-generation wireless earbuds with superior sound and comfort.',
    features: ['True Wireless', 'Touch Controls', 'Water Resistant', 'Quick Charge']
  },
  {
    id: '3',
    name: 'Light Grey Surface Headphone',
    price: 249,
    image: 'https://images.pexels.com/photos/4019405/pexels-photo-4019405.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Headphones',
    rating: 4.7,
    reviews: 654,
    colors: ['grey', 'black', 'blue'],
    description: 'Boosted with bass - Professional studio-grade headphones for audiophiles.',
    features: ['Studio Quality', 'Enhanced Bass', 'Comfortable Fit', 'Detachable Cable']
  },
  {
    id: '4',
    name: 'Gaming Headset Pro',
    price: 179,
    image: 'https://images.pexels.com/photos/3945668/pexels-photo-3945668.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Gaming',
    rating: 4.5,
    reviews: 423,
    colors: ['red', 'black', 'green'],
    description: 'Professional gaming headset with surround sound and crystal clear microphone.',
    features: ['7.1 Surround Sound', 'Noise-canceling Mic', 'RGB Lighting', 'Comfortable Padding']
  },
  {
    id: '5',
    name: 'Smart Speaker Hub',
    price: 149,
    image: 'https://images.pexels.com/photos/4790280/pexels-photo-4790280.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Speakers',
    rating: 4.4,
    reviews: 789,
    colors: ['white', 'black', 'grey'],
    description: 'Smart home speaker with voice assistant and premium sound quality.',
    features: ['Voice Assistant', 'Smart Home Control', '360° Sound', 'Multi-room Audio']
  },
  {
    id: '6',
    name: 'Studio Monitor Speakers',
    price: 399,
    image: 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'Speakers',
    rating: 4.9,
    reviews: 234,
    colors: ['black', 'white'],
    description: 'Professional studio monitors for accurate sound reproduction.',
    features: ['Flat Response', 'Bi-amplified', 'XLR/TRS Inputs', 'Room Correction']
  }
];