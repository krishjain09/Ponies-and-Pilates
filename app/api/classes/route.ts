// app/api/classes/route.ts
import { NextResponse } from 'next/server';
import type { ApiResponse, Class } from '@/types';

const CLASSES: Class[] = [
  {
    _id: 'c1',
    title: 'Beginner Flow',
    level: 'Beginner',
    duration: 60,
    instructor: 'Priya Kulkarni',
    price: 1800,
    spotsLeft: 8,
    description: 'Discover the fundamentals of Pilates in the most calming outdoor setting Mumbai has ever seen. Designed for first-timers — expect breath, intention, and a surprising amount of joy.',
    schedule: 'Sat & Sun · 7:00 AM',
    image: '/event2.jpg',
  },
  {
    _id: 'c2',
    title: 'Strength Pilates',
    level: 'Intermediate',
    duration: 75,
    instructor: 'Anika Rao',
    price: 2200,
    spotsLeft: 5,
    description: 'A sculpting, powerful session set against the energy of the racecourse. Resistance bands, Pilates balls, and the sound of hooves in the distance — your new favourite workout.',
    schedule: 'Tue, Thu · 6:30 AM',
    image: '/event1.jpg',
  },
  {
    _id: 'c3',
    title: 'Sunset Recovery',
    level: 'All Levels',
    duration: 60,
    instructor: 'Meera Sharma',
    price: 1600,
    spotsLeft: 2,
    description: 'Unwind as the Mumbai sky turns amber gold. A restorative Pilates flow designed to melt tension, restore balance, and close your day beautifully — with horses as your witnesses.',
    schedule: 'Mon, Wed, Fri · 6:00 PM',
    image: '/event3.jpg',
  },
];

export async function GET() {
  return NextResponse.json<ApiResponse<Class[]>>({ success: true, data: CLASSES });
}
