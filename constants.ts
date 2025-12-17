import { Destination, Package, Testimonial } from "./types";

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Maasai Mara',
    country: 'Kenya',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
  },
  {
    id: '2',
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea904ac22ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: '3',
    name: 'Zanzibar',
    country: 'Tanzania',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aeb4227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: '4',
    name: 'Cairo',
    country: 'Egypt',
    image: 'https://images.unsplash.com/photo-1572252009289-9ef9975708a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
  },
];

export const POPULAR_PACKAGES: Package[] = [
  {
    id: 'p1',
    title: 'Safari & Beach Bliss',
    location: 'Kenya & Zanzibar',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    price: 1850,
    days: 7,
    rating: 4.9,
  },
  {
    id: 'p2',
    title: 'Desert Dunes Mystery',
    location: 'Dubai & Abu Dhabi',
    image: 'https://images.unsplash.com/photo-1451337516015-6b6fcd1c9063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    price: 1400,
    days: 5,
    rating: 4.8,
  },
  {
    id: 'p3',
    title: 'Pharaohs & The Nile',
    location: 'Egypt',
    image: 'https://images.unsplash.com/photo-1539650116455-251d9a04a41d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    price: 1200,
    days: 6,
    rating: 4.7,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Amina El-Sayed",
    location: "Cairo, Egypt",
    comment: "Tuwai Adventures planned the perfect honeymoon for us in Zanzibar. The AI itinerary was spot on with our preferences!",
    avatar: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 2,
    name: "John Smith",
    location: "London, UK",
    comment: "The Maasai Mara safari was a life-changing experience. Professional guides and seamless booking.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 3,
    name: "Sarah Kimani",
    location: "Nairobi, Kenya",
    comment: "I love the modern approach to travel planning. Highly recommended for anyone wanting to explore the Middle East.",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  }
];