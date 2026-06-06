// app/api/events/route.ts
import { NextResponse } from 'next/server';
import type { ApiResponse, Event } from '@/types';

// Static event data — swap with MongoDB query once DB is live
const EVENTS: Event[] = [
  {
    _id: '1',
    title: 'Sunrise Pilates with Horses',
    subtitle: 'The original. The iconic. The unforgettable.',
    date: '2025-07-20',
    time: '6:30 AM',
    capacity: 30,
    spotsLeft: 8,
    level: 'All Levels',
    price: 2500,
    image: '/story2.jpeg',
    category: 'Signature',
    isFeatured: true,
    location: 'Mahalaxmi Racecourse, Mumbai',
    description: 'Experience the magic of morning Pilates as the sun rises over Mahalaxmi Racecourse, with thoroughbred horses grazing just metres from your mat.',
    tags: ['Sunrise', 'Horses', 'Outdoor', 'All Levels'],
  },
  {
    _id: '2',
    title: 'Golden Hour Flow & Brunch',
    subtitle: 'Move. Glow. Celebrate.',
    date: '2025-08-02',
    time: '5:30 PM',
    capacity: 25,
    spotsLeft: 12,
    level: 'Intermediate',
    price: 3200,
    image: '/story3.jpeg',
    category: 'Wellness · Brunch',
    isFeatured: false,
    location: 'Mahalaxmi Racecourse, Mumbai',
    description: 'A golden-hour session followed by an curated wellness brunch in the open air. For women who believe fitness and joy belong together.',
    tags: ['Golden Hour', 'Brunch', 'Community'],
  },
  {
    _id: '3',
    title: 'Independence Day Equestrian Pilates',
    subtitle: 'Free your body. Free your mind.',
    date: '2025-08-15',
    time: '7:00 AM',
    capacity: 50,
    spotsLeft: 28,
    level: 'All Levels',
    price: 1800,
    image: '/hero-pilates.jpeg',
    category: 'Community · Fitness',
    isFeatured: false,
    location: 'Mahalaxmi Racecourse, Mumbai',
    description: 'Celebrate independence with an open-air session surrounded by Mumbai\'s most majestic horses. Every body welcome.',
    tags: ['Special Edition', 'Community', 'Outdoor'],
  },
  {
    _id: '4',
    title: 'Full Moon Pilates Retreat',
    subtitle: 'Surrender to the stillness.',
    date: '2025-08-28',
    time: '8:00 PM',
    capacity: 15,
    spotsLeft: 3,
    level: 'All Levels',
    price: 4500,
    image: '/poster.jpeg',
    category: 'Retreat · Luxury',
    isFeatured: false,
    location: 'Mahalaxmi Racecourse, Mumbai',
    description: 'A mystical evening under the full moon — horses, soft candlelight, deep restorative Pilates, and a curated post-session ceremony.',
    tags: ['Full Moon', 'Luxury', 'Intimate', 'Evening'],
  },
];

export async function GET() {
  return NextResponse.json<ApiResponse<Event[]>>({ success: true, data: EVENTS });
}
