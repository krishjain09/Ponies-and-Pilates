// server/models/Event.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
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
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    capacity: { type: Number, required: true, min: 1 },
    spotsLeft: { type: Number, required: true, min: 0 },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
      default: 'All Levels',
    },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, default: '/event1.jpg' },
    category: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
    location: { type: String, default: 'Mahalaxmi Racecourse, Mumbai' },
    description: { type: String },
    tags: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Event = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);
