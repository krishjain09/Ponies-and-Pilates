// types/index.ts

export interface User {
  _id: string;
  fullName: string;
  mobile: string;
  email?: string;
  passwordHash: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthUser {
  _id: string;
  fullName: string;
  mobile: string;
  email?: string;
  role: 'user' | 'admin';
}

export interface JWTPayload {
  userId: string;
  mobile: string;
  role: string;
}

export interface Event {
  _id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  capacity: number;
  spotsLeft: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  price: number;
  image: string;
  category: string;
  isFeatured: boolean;
  location: string;
  description: string;
  tags: string[];
}

export interface Class {
  _id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: number;
  instructor: string;
  price: number;
  spotsLeft: number;
  description: string;
  schedule: string;
  image?: string;
}

export interface Booking {
  _id: string;
  userId: string;
  eventId?: string;
  classId?: string;
  type: 'event' | 'class';
  status: 'pending' | 'confirmed' | 'cancelled';
  amount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: Date;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginPayload {
  mobile: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  mobile: string;
  password: string;
  email?: string;
}
