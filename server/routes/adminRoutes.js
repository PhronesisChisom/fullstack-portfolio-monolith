import express from 'express';
import crypto from 'crypto';
import ContactLead from '../models/ContactLead.js';
import Booking from '../models/Booking.js';
import AdminConfig from '../models/AdminConfig.js';

const router = express.Router();

// Helper to hash password with salt
const hashPassword = (password, salt) =>
  crypto.scryptSync(password, salt, 64).toString('hex');

// Middleware to verify Admin Password (checks MongoDB first, falls back to .env)
const verifyAdmin = async (req, res, next) => {
  try {
    const secret = req.headers['x-admin-secret'];
    if (!secret) {
      return res.status(401).json({ error: 'Admin password required.' });
    }

    const config = await AdminConfig.findOne({ key: 'primary_admin' });

    if (config) {
      const hashedInput = hashPassword(secret, config.salt);
      if (hashedInput !== config.passwordHash) {
        return res.status(401).json({ error: 'Invalid admin password.' });
      }
    } else if (secret !== process.env.ADMIN_SECRET) {
      return res.status(401).json({ error: 'Invalid admin password.' });
    }

    next();
  } catch (error) {
    res.status(500).json({ error: 'Authentication error.' });
  }
};

// 1. Fetch Dashboard Data
router.get('/dashboard', verifyAdmin, async (req, res) => {
  try {
    const [leads, bookings] = await Promise.all([
      ContactLead.find().sort({ createdAt: -1 }),
      Booking.find().sort({ createdAt: -1 }),
    ]);

    res.json({ success: true, leads, bookings });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load admin data.' });
  }
});

// 2. Change Admin Password
router.post('/change-password', verifyAdmin, async (req, res) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res
        .status(400)
        .json({ error: 'New password must be at least 6 characters long.' });
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(newPassword, salt);

    await AdminConfig.findOneAndUpdate(
      { key: 'primary_admin' },
      { passwordHash, salt },
      { upsert: true, new: true }
    );

    res.json({ success: true, message: 'Admin password updated successfully!' });
  } catch (error) {
    console.error('Password Change Error:', error);
    res.status(500).json({ error: 'Failed to update password.' });
  }
});

// 3. Delete a Contact Message
router.delete('/leads/:id', verifyAdmin, async (req, res) => {
  try {
    await ContactLead.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message.' });
  }
});

// 4. Delete a Booking
router.delete('/bookings/:id', verifyAdmin, async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete booking.' });
  }
});

export default router;
