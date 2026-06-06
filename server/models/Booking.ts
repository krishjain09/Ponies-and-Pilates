// server/models/Booking.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  userId: mongoose.Types.ObjectId;
  eventId?: mongoose.Types.ObjectId;
  classId?: mongoose.Types.ObjectId;
  type: 'event' | 'class';
  status: 'pending' | 'confirmed' | 'cancelled';
  amount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentId?: string; // future: Razorpay/Stripe payment ID
  razorpayOrderId?: string;
  stripePaymentIntentId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    eventId: { type: Schema.Types.ObjectId, ref: 'Event' },
    classId: { type: Schema.Types.ObjectId, ref: 'Class' },
    type: { type: String, enum: ['event', 'class'], required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },
    amount: { type: Number, required: true, min: 0 },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded'],
      default: 'pending',
    },
    paymentId: { type: String },
    razorpayOrderId: { type: String }, // Ready for Razorpay
    stripePaymentIntentId: { type: String }, // Ready for Stripe
    notes: { type: String },
  },
  { timestamps: true }
);

BookingSchema.index({ userId: 1, createdAt: -1 });
BookingSchema.index({ eventId: 1 });

export const Booking =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);
