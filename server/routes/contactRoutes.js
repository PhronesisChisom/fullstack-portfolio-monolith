import express from 'express';
import ContactLead from '../models/ContactLead.js';
import { sendContactNotification } from '../services/emailService.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const lead = await ContactLead.create({ name, email, subject, message });

    // Send email asynchronously so the frontend never hangs or times out
    sendContactNotification({ name, email, subject, message }).catch((mailErr) =>
      console.error('Contact Email Error:', mailErr.message)
    );

    res.status(201).json({ success: true, message: 'Message saved and delivered!', lead });
  } catch (error) {
    console.error('Contact Error:', error);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

export default router;
