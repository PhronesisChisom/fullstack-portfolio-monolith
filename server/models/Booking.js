import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
{
    tx_ref: { type: String, required: true, unique: true },
    flw_id: { type: String },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    whatsapp: { type: String, required: true, trim: true },
    tier: {
      type: String,
      enum: ['30mins', '1hour', '1hour30mins'],
      required: true,
    },
    durationLabel: { type: String, required: true },
    amount: { type: Number, required: true },
    preferredDate: { type: String, required: true },
    notes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['PENDING', 'PAID', 'FAILED'],
      default: 'PENDING',
    },
  },
  { timestamps: true }
);

// Automatically delete booking records after 14 days (2 weeks)
bookingSchema.index({ createdAt: 1 }, { expireAfterSeconds: 1209600 });

export default mongoose.model('Booking', bookingSchema);
