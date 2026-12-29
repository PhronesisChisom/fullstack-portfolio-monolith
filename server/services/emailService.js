import axios from 'axios';

/* =========================================================
   EDITABLE EMAIL BRANDING DETAILS
   ========================================================= */
const BRAND_NAME = 'Chisom Wisdom Ekeh | Fullstack Engineer';
const WHATSAPP_LINK = 'https://wa.me/2347049233324'; // Replace with your WhatsApp link
const EMAIL_HEADER_IMAGE =
  'https://res.cloudinary.com/acy5cuqd/image/upload/q_auto,w_1200/v1798474747/samples/people/jazz.jpg';

// Send HTML Email via Brevo HTTPS API (Works 100% on Render Free Tier)
const sendBrevoEmail = async ({ to, replyTo, subject, htmlContent }) => {
  if (!process.env.BREVO_API_KEY || !process.env.EMAIL_USER) {
    throw new Error('BREVO_API_KEY or EMAIL_USER is missing in environment variables');
  }

  await axios.post(
    'https://api.brevo.com/v3/smtp/email',
    {
      sender: { name: BRAND_NAME, email: process.env.EMAIL_USER },
      to: [{ email: to }],
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
      subject,
      htmlContent,
    },
    {
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    }
  );
};

// Reusable Executive HTML Wrapper
const buildEmailLayout = ({ badge, title, subtitle, bannerImage, bodyHtml, ctaText, ctaUrl }) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background-color:#0f172a; font-family:'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#e2e8f0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0f172a; padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#1e293b; border-radius:16px; overflow:hidden; border:1px solid #334155;">
          
          <!-- Hero Image Banner -->
          <tr>
            <td style="position:relative; background-color:#020617;">
              <img src="${bannerImage}" alt="${BRAND_NAME}" width="600" style="width:100%; max-height:190px; object-fit:cover; display:block;" />
            </td>
          </tr>

          <!-- Title & Status Badge -->
          <tr>
            <td style="padding:28px 32px 16px 32px; background:linear-gradient(135deg, #064e3b 0%, #1e293b 100%);">
              <span style="display:inline-block; padding:5px 12px; font-size:11px; font-weight:700; letter-spacing:0.8px; text-transform:uppercase; color:#10b981; background-color:rgba(16,185,129,0.15); border:1px solid rgba(16,185,129,0.4); border-radius:999px;">
                ${badge}
              </span>
              <h1 style="margin:14px 0 6px 0; font-size:24px; line-height:1.3; color:#ffffff; font-weight:800;">
                ${title}
              </h1>
              <p style="margin:0; font-size:14px; color:#cbd5e1; line-height:1.5;">
                ${subtitle}
              </p>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding:24px 32px; background-color:#1e293b; font-size:15px; line-height:1.6; color:#e2e8f0;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Call To Action Button -->
          ${
            ctaText && ctaUrl
              ? `<tr>
                  <td align="center" style="padding:8px 32px 32px 32px; background-color:#1e293b;">
                    <a href="${ctaUrl}" target="_blank" style="display:inline-block; padding:14px 28px; background-color:#10b981; color:#020617; font-weight:700; font-size:14px; text-decoration:none; border-radius:10px;">
                      ${ctaText}
                    </a>
                  </td>
                </tr>`
              : ''
          }

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px; background-color:#020617; text-align:center; font-size:12px; color:#64748b; border-top:1px solid #334155;">
              <p style="margin:0 0 4px 0; color:#94a3b8; font-weight:600;">${BRAND_NAME}</p>
              <p style="margin:0;">Website Development • Mobile App Development • Cloud & Digital Solutions • Lagos, Nigeria</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// 1. Direct Contact Form Notification Email (Sent to You)
export const sendContactNotification = async ({ name, email, subject, message }) => {
  const html = buildEmailLayout({
    badge: 'New Project Inquiry',
    title: `Message from ${name}`,
    subtitle: 'Someone reached out through your portfolio contact form.',
    bannerImage: EMAIL_HEADER_IMAGE,
    bodyHtml: `
      <table width="100%" cellpadding="10" cellspacing="0" style="background-color:#0f172a; border-radius:12px; border:1px solid #334155; margin-bottom:18px;">
        <tr>
          <td style="color:#94a3b8; font-size:13px; width:110px;"><strong>Client Name:</strong></td>
          <td style="color:#ffffff; font-size:14px;">${name}</td>
        </tr>
        <tr>
          <td style="color:#94a3b8; font-size:13px;"><strong>Email:</strong></td>
          <td style="color:#10b981; font-size:14px;">${email}</td>
        </tr>
        <tr>
          <td style="color:#94a3b8; font-size:13px;"><strong>Subject:</strong></td>
          <td style="color:#ffffff; font-size:14px;">${subject || 'General Project Inquiry'}</td>
        </tr>
      </table>

      <div style="background-color:#0f172a; padding:18px; border-left:4px solid #10b981; border-radius:8px; color:#f1f5f9;">
        <p style="margin:0 0 6px 0; font-size:12px; text-transform:uppercase; letter-spacing:0.6px; color:#94a3b8;">Project Details</p>
        <p style="margin:0; white-space:pre-line;">${message}</p>
      </div>
    `,
    ctaText: `Reply Directly to ${name}`,
    ctaUrl: `mailto:${email}?subject=Re: ${encodeURIComponent(subject || 'Your Project Inquiry')}`,
  });

  await sendBrevoEmail({
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Portfolio Inquiry: ${subject || name}`,
    htmlContent: html,
  });
};
// 2. Paid Consultation Confirmation Emails (Sent to You AND the Client)
export const sendBookingConfirmation = async (booking) => {
  const summaryTable = `
    <table width="100%" cellpadding="10" cellspacing="0" style="background-color:#0f172a; border-radius:12px; border:1px solid #334155; margin:16px 0;">
      <tr>
        <td style="color:#94a3b8; font-size:13px; width:140px;"><strong>Session Package:</strong></td>
        <td style="color:#ffffff; font-size:14px; font-weight:700;">${booking.durationLabel}</td>
      </tr>
      <tr>
        <td style="color:#94a3b8; font-size:13px;"><strong>Amount Paid:</strong></td>
        <td style="color:#10b981; font-size:15px; font-weight:800;">₦${booking.amount.toLocaleString()} (PAID)</td>
      </tr>
      <tr>
        <td style="color:#94a3b8; font-size:13px;"><strong>Preferred Date/Time:</strong></td>
        <td style="color:#ffffff; font-size:14px;">${booking.preferredDate}</td>
      </tr>
      <tr>
        <td style="color:#94a3b8; font-size:13px;"><strong>Client WhatsApp:</strong></td>
        <td style="color:#ffffff; font-size:14px;">${booking.whatsapp}</td>
      </tr>
      <tr>
        <td style="color:#94a3b8; font-size:13px;"><strong>Transaction Ref:</strong></td>
        <td style="color:#94a3b8; font-size:12px; font-family:monospace;">${booking.tx_ref}</td>
      </tr>
    </table>
  `;

  // A. Admin Notification Email (To You)
  const adminHtml = buildEmailLayout({
    badge: 'Payment Confirmed',
    title: `New Paid Consultation: ${booking.name}`,
    subtitle: 'A client has completed payment for a project discovery & scoping call.',
    bannerImage: EMAIL_HEADER_IMAGE,
    bodyHtml: `
      ${summaryTable}
      ${
        booking.notes
          ? `<div style="background-color:#0f172a; padding:16px; border-left:4px solid #6366f1; border-radius:8px; color:#f1f5f9;">
              <p style="margin:0 0 6px 0; font-size:12px; text-transform:uppercase; color:#94a3b8;">Client Project Brief</p>
              <p style="margin:0; white-space:pre-line;">${booking.notes}</p>
            </div>`
          : ''
      }
    `,
    ctaText: `Message ${booking.name} on WhatsApp`,
    ctaUrl: `https://wa.me{booking.whatsapp.replace(/[^0-9]/g, '')}`,
  });

  await sendBrevoEmail({
    to: process.env.EMAIL_USER,
    subject: `PAID Consultation (${booking.durationLabel}) - ${booking.name}`,
    htmlContent: adminHtml,
  });

  // B. Client Receipt & Confirmation Email (To the Client)
  const clientHtml = buildEmailLayout({
    badge: 'Booking Confirmed',
    title: `Thank You, ${booking.name}!`,
    subtitle: 'Your 1-on-1 project consultation is officially confirmed.',
    bannerImage: EMAIL_HEADER_IMAGE,
    bodyHtml: `
      <p style="margin-top:0;">
        I have received your payment and reserved your slot to discuss the <strong>website, mobile app, or digital platform</strong> you want to build.
      </p>
      ${summaryTable}
      <p style="margin-bottom:0; color:#cbd5e1;">
        I will reach out via WhatsApp (<strong>${booking.whatsapp}</strong>) or email shortly with your private Google Meet / Zoom session link ahead of our scheduled time.
      </p>
    `,
    ctaText: 'Chat With Me on WhatsApp',
    ctaUrl: WHATSAPP_LINK,
  });

  await sendBrevoEmail({
    to: booking.email,
    subject: `Consultation Confirmed (${booking.durationLabel}) - ${BRAND_NAME}`,
    htmlContent: clientHtml,
  });
};
