import mongoose from 'mongoose';

const adminConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary_admin', unique: true },
    passwordHash: { type: String, required: true },
    salt: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('AdminConfig', adminConfigSchema);
