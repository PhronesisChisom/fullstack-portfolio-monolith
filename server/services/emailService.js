import nodemailer from 'nodemailer';

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('EMAIL_USER or EMAIL_PASS is missing in your .env file');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendContactNotification = async ({ name, email, subject, message }) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: `"Portfolio Lead" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Portfolio Message: ${subject || name}`,
    html: `
      <h3>New Inquiry From Your Portfolio</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });
};

export const sendBookingConfirmation = async (booking) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: `"Consultation Booking" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    subject: `PAID Consultation (${booking.durationLabel}) - ${booking.name}`,
    html: `
      <h3>New Paid Consultation Booked!</h3>
      <p><strong>Client:</strong> ${booking.name}</p>
      <p><strong>Email:</strong> ${booking.email}</p>
      <p><strong>WhatsApp:</strong> ${booking.whatsapp}</p>
      <p><strong>Package:</strong> ${booking.durationLabel} (₦${booking.amount.toLocaleString()})</p>
      <p><strong>Preferred Date/Time:</strong> ${booking.preferredDate}</p>
      <p><strong>Notes:</strong> ${booking.notes || 'None'}</p>
      <p><strong>Ref:</strong> ${booking.tx_ref}</p>
    `,
  });

  await transporter.sendMail({
    from: `"Chisom Wisdom Ekeh" <${process.env.EMAIL_USER}>`,
    to: booking.email,
    subject: `Consultation Confirmed (${booking.durationLabel})`,
    html: `
      <h3>Hi ${booking.name},</h3>
      <p>Your payment of <strong>₦${booking.amount.toLocaleString()}</strong> for a <strong>${booking.durationLabel}</strong> consultation is confirmed!</p>
      <p><strong>Preferred Time:</strong> ${booking.preferredDate}</p>
      <p><strong>Transaction Ref:</strong> ${booking.tx_ref}</p>
      <p>I will reach out via WhatsApp (${booking.whatsapp}) or email shortly with your Google Meet / Zoom link.</p>
      <br/>
      <p>Best regards,<br/>Fullstack Software Engineer</p>
    `,
  });
};
