import nodemailer from 'nodemailer';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!gmailUser || !gmailPass) {
    return res.status(500).json({
      error: 'Email service is not configured yet (missing GMAIL_USER or GMAIL_APP_PASSWORD).',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const type = body.type === 'call' ? 'call' : 'contact';
    const senderEmail = String(body.email || '').trim();

    if (!senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    if (type === 'call') {
      const duration = String(body.duration || '15 min').trim();
      const slot = String(body.slot || '10:30 AM IST').trim();

      await Promise.all([
        // 1. Notification to Sibsankar
        transporter.sendMail({
          from: `"Portfolio · Book a Call" <${gmailUser}>`,
          to: gmailUser,
          replyTo: senderEmail,
          subject: `New Call Request (${duration} · ${slot}) from ${senderEmail}`,
          text: `You have a new call booking request:\n\nEmail: ${senderEmail}\nDuration: ${duration}\nPreferred Slot: ${slot}`,
          html: `
            <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
              <h2 style="margin:0 0 12px;color:#111827;">New Call Request</h2>
              <p style="margin:0 0 8px;color:#374151;"><strong>From:</strong> ${escapeHtml(senderEmail)}</p>
              <p style="margin:0 0 8px;color:#374151;"><strong>Duration:</strong> ${escapeHtml(duration)}</p>
              <p style="margin:0 0 16px;color:#374151;"><strong>Preferred Slot:</strong> ${escapeHtml(slot)}</p>
              <p style="margin:0;font-size:13px;color:#6b7280;">Reply directly to this email to send the calendar invite.</p>
            </div>
          `,
        }),

        // 2. Auto-reply confirmation to the sender
        transporter.sendMail({
          from: `"Sibsankar Maity" <${gmailUser}>`,
          to: senderEmail,
          subject: `Call Request Confirmed (${duration} · ${slot}) — Sibsankar Maity`,
          text: `Hi there,\n\nThank you for booking a call! I've received your request for a ${duration} call at ${slot}.\n\nI'll follow up shortly with the meeting link.\n\nBest,\nSibsankar Maity`,
          html: `
            <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
              <h2 style="margin:0 0 12px;color:#111827;">Call Request Received!</h2>
              <p style="margin:0 0 12px;color:#374151;line-height:1.6;">
                Hi there, thank you for booking a call through my portfolio. I've received your request:
              </p>
              <div style="background:#f9fafb;padding:14px 16px;border-radius:8px;margin-bottom:16px;color:#111827;">
                <div><strong>Duration:</strong> ${escapeHtml(duration)}</div>
                <div><strong>Preferred Time:</strong> ${escapeHtml(slot)}</div>
              </div>
              <p style="margin:0;color:#374151;line-height:1.6;">
                I'll get back to you soon with the calendar invite.<br/><br/>
                Best,<br/>
                <strong>Sibsankar Maity</strong>
              </p>
            </div>
          `,
        }),
      ]);

      return res.status(200).json({ ok: true });
    }

    // Contact message
    const name = String(body.name || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !message) {
      return res.status(400).json({ error: 'Name and message are required.' });
    }

    await Promise.all([
      // 1. Notification to Sibsankar
      transporter.sendMail({
        from: `"Portfolio Contact" <${gmailUser}>`,
        to: gmailUser,
        replyTo: senderEmail,
        subject: `New Portfolio Message from ${name}`,
        text: `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
            <h2 style="margin:0 0 12px;color:#111827;">New Message from ${escapeHtml(name)}</h2>
            <p style="margin:0 0 12px;color:#374151;"><strong>Email:</strong> ${escapeHtml(senderEmail)}</p>
            <div style="background:#f9fafb;padding:14px 16px;border-radius:8px;color:#111827;white-space:pre-wrap;line-height:1.6;">${escapeHtml(message)}</div>
          </div>
        `,
      }),

      // 2. Auto-reply confirmation to the sender
      transporter.sendMail({
        from: `"Sibsankar Maity" <${gmailUser}>`,
        to: senderEmail,
        subject: `Thanks for reaching out, ${name}! — Sibsankar Maity`,
        text: `Hi ${name},\n\nThank you for sending a message! I've received your note and will get back to you as soon as possible.\n\nYour message:\n"${message}"\n\nBest,\nSibsankar Maity`,
        html: `
          <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
            <h2 style="margin:0 0 12px;color:#111827;">Message Received!</h2>
            <p style="margin:0 0 12px;color:#374151;line-height:1.6;">
              Hi <strong>${escapeHtml(name)}</strong>, thank you for reaching out! I've received your message and will reply shortly.
            </p>
            <div style="background:#f9fafb;padding:14px 16px;border-radius:8px;margin-bottom:16px;color:#374151;white-space:pre-wrap;line-height:1.6;">${escapeHtml(message)}</div>
            <p style="margin:0;color:#374151;line-height:1.6;">
              Best,<br/>
              <strong>Sibsankar Maity</strong>
            </p>
          </div>
        `,
      }),
    ]);

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      error: 'Failed to send email. Please try again or email directly.',
    });
  }
}
