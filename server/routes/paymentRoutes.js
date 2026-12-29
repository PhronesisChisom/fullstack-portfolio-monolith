import express from 'express';
import axios from 'axios';
import Booking from '../models/Booking.js';
import { sendBookingConfirmation } from '../services/emailService.js';

const router = express.Router();

const PRICING_TIERS = {
  '30mins': { amount: 10000, label: '30 Mins+ Strategy Call' },
  '1hour': { amount: 20000, label: '1 Hour+ Architecture Deep-Dive' },
  '1hour30mins': { amount: 25000, label: '1 Hour 30 Mins+ VIP Audit' },
};

// 1. Initialize Flutterwave Payment
router.post('/initialize', async (req, res) => {
  try {
    const { name, email, whatsapp, tier, preferredDate, notes } = req.body;
    const selectedPlan = PRICING_TIERS[tier];

    if (!name || !email || !whatsapp || !selectedPlan || !preferredDate) {
      return res.status(400).json({ error: 'Please fill in all required booking fields.' });
    }

    const tx_ref = `CONS-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    await Booking.create({
      tx_ref,
      name,
      email,
      whatsapp,
      tier,
      durationLabel: selectedPlan.label,
      amount: selectedPlan.amount,
      preferredDate,
      notes,
      status: 'PENDING',
    });

    const baseUrl =
      process.env.NODE_ENV === 'production'
        ? `${req.protocol}://${req.get('host')}`
        : process.env.CLIENT_URL;

    const flwResponse = await axios.post(
      'https://api.flutterwave.com/v3/payments',
      {
        tx_ref,
        amount: selectedPlan.amount,
        currency: 'NGN',
        redirect_url: `${baseUrl}/book?status=verify&tx_ref=${tx_ref}`,
        customer: {
          email,
          phonenumber: whatsapp,
          name,
        },
        customizations: {
          title: 'Developer Consultation Booking',
          description: selectedPlan.label,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
        },
      }
    );

    res.json({
      success: true,
      paymentLink: flwResponse.data.data.link,
      tx_ref,
    });
  } catch (error) {
    console.error('Flutterwave Init Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Unable to initialize Flutterwave checkout.' });
  }
});

// 2. Verify Payment After Redirect
router.get('/verify/:tx_ref', async (req, res) => {
  try {
    const { tx_ref } = req.params;
    const { transaction_id } = req.query;

    const booking = await Booking.findOne({ tx_ref });
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    if (booking.status === 'PAID') {
      return res.json({ success: true, booking });
    }

    if (!transaction_id) {
      return res.status(400).json({ error: 'Missing transaction ID.' });
    }

    const verifyRes = await axios.get(
      `https://api.flutterwave.com/v3/transactions/${transaction_id}/verify`,
      {
        headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` },
      }
    );

    const data = verifyRes.data.data;
    if (
      data.status === 'successful' &&
      data.currency === 'NGN' &&
      data.amount >= booking.amount
    ) {
      booking.status = 'PAID';
      booking.flw_id = String(data.id);
      await booking.save();

      // Send executive confirmation emails asynchronously so the receipt renders immediately
      sendBookingConfirmation(booking).catch((mailErr) =>
        console.error('Booking Email Error:', mailErr.message)
      );

      return res.json({ success: true, booking });
    }

    res.status(400).json({ success: false, error: 'Payment verification failed.' });
  } catch (error) {
    console.error('Verify Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Error verifying payment.' });
  }
});

// 3. Flutterwave Webhook
router.post('/webhook', async (req, res) => {
  try {
    const signature = req.headers['verif-hash'];
    if (!signature || signature !== process.env.FLW_SECRET_HASH) {
      return res.status(401).end();
    }

    const payload = req.body;
    if (payload.event === 'charge.completed' && payload.data.status === 'successful') {
      const tx_ref = payload.data.tx_ref;
      const booking = await Booking.findOne({ tx_ref });

      if (booking && booking.status !== 'PAID' && payload.data.amount >= booking.amount) {
        booking.status = 'PAID';
        booking.flw_id = String(payload.data.id);
        await booking.save();

        sendBookingConfirmation(booking).catch((mailErr) =>
          console.error('Webhook Email Error:', mailErr.message)
        );
      }
    }

    res.status(200).end();
  } catch (error) {
    console.error('Webhook Error:', error);
    res.status(500).end();
  }
});

export default router;
