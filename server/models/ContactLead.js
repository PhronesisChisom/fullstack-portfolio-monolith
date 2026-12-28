import mongoose from 'mongoose';

const contactLeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    subject: { type: String, default: 'Portfolio Inquiry', trim: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

// Automatically delete contact leads after 14 days (2 weeks)
contactLeadSchema.index({ createdAt: 1 }, { expireAfterSeconds: 1209600 });

export default mongoose.model('ContactLead', contactLeadSchema);
