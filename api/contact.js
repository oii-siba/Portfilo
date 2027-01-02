import nodemailer from 'nodemailer';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSiteOrigin(req) {
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  if (host && !host.includes('localhost') && !host.includes('127.0.0.1')) {
    return `${proto}://${host}`;
  }
  return '';
}

function buildAutoReplyHtml({
  avatarUrl,
  siteUrl,
  badgeText,
  heading,
  greetingHtml,
  highlightHtml,
  closingText,
}) {
  const portfolioHref = siteUrl || 'https://github.com/oii-siba';
  return `
    <div style="background-color:#f3f4f6;padding:32px 14px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;background-color:#ffffff;border-radius:18px;border:1px solid #e5e7eb;overflow:hidden;box-shadow:0 12px 30px rgba(15,23,42,0.06);">
        <!-- Top Dark Editorial Header with Portrait -->
        <tr>
          <td style="background:linear-gradient(135deg,#090d16 0%,#131e3a 100%);padding:24px 26px;">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
              <tr>
                <td width="68" valign="middle">
                  <img
                    src="${escapeHtml(avatarUrl)}"
                    alt="Sibsankar Maity"
                    width="56"
                    height="56"
                    style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2.5px solid #3b82f6;display:block;background-color:#1e293b;"
                  />
                </td>
                <td valign="middle" style="padding-left:6px;">
                  <div style="font-size:18px;font-weight:700;color:#ffffff;letter-spacing:-0.01em;">
                    Sibsankar Maity
                  </div>
                  <div style="font-size:13px;color:#cbd5e1;margin-top:2px;">
                    Developer &amp; Designer · Full-Stack &amp; AI
                  </div>
                </td>
                <td align="right" valign="top">
                  <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:rgba(34,197,94,0.16);color:#4ade80;font-size:11px;font-weight:600;border:1px solid rgba(74,222,128,0.28);">
                    ${escapeHtml(badgeText)}
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:26px;">
            <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;color:#0f172a;letter-spacing:-0.015em;">
              ${escapeHtml(heading)}
            </h1>
            <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#334155;">
              ${greetingHtml}
            </p>

            <div style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #2563eb;border-radius:10px;padding:15px 18px;margin-bottom:20px;font-size:14px;line-height:1.65;color:#1e293b;">
              ${highlightHtml}
            </div>

            <p style="margin:0 0 22px;font-size:14.5px;line-height:1.65;color:#475569;">
              ${escapeHtml(closingText)}
            </p>

            <!-- Action Links -->
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-right:8px;">
                  <a href="${escapeHtml(portfolioHref)}" style="display:inline-block;padding:9px 16px;border-radius:9px;background-color:#0f172a;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;">
                    Visit Portfolio
                  </a>
                </td>
                <td style="padding-right:8px;">
                  <a href="https://github.com/oii-siba" style="display:inline-block;padding:9px 14px;border-radius:9px;border:1px solid #cbd5e1;color:#0f172a;text-decoration:none;font-size:13px;font-weight:600;">
                    GitHub
                  </a>
                </td>
                <td>
                  <a href="https://x.com/Siba0798" style="display:inline-block;padding:9px 14px;border-radius:9px;border:1px solid #cbd5e1;color:#0f172a;text-decoration:none;font-size:13px;font-weight:600;">
                    X / Twitter
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:16px 26px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
            Sent automatically from Sibsankar Maity&apos;s Portfolio · Purba Medinipur, WB, India
          </td>
        </tr>
      </table>
    </div>
  `;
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

    const siteOrigin = getSiteOrigin(req);
    const avatarUrl = siteOrigin
      ? `${siteOrigin}/images/hero-portrait.jpg`
      : 'https://github.com/oii-siba.png';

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

      // 1. Notification to Sibsankar
      await transporter.sendMail({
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
      });

      // 2. Stylish Auto-reply confirmation to the sender
      await transporter.sendMail({
        from: `"Sibsankar Maity" <${gmailUser}>`,
        to: senderEmail,
        replyTo: gmailUser,
        subject: `Call Request Confirmed (${duration} · ${slot}) — Sibsankar Maity`,
        text: `Hi there,\n\nThank you for booking a call! I've received your request for a ${duration} call at ${slot}.\n\nI'll follow up shortly with the meeting link.\n\nBest,\nSibsankar Maity`,
        html: buildAutoReplyHtml({
          avatarUrl,
          siteUrl: siteOrigin,
          badgeText: 'Call Scheduled',
          heading: 'Call Request Received!',
          greetingHtml: 'Hi there, thank you for booking a call through my portfolio. Here are your selected details:',
          highlightHtml: `
            <div style="margin-bottom:4px;"><strong>Duration:</strong> ${escapeHtml(duration)}</div>
            <div><strong>Preferred Time:</strong> ${escapeHtml(slot)}</div>
          `,
          closingText: "I'll review the slot and send over the meeting link shortly. Looking forward to speaking with you!",
        }),
      });

      transporter.close();
      return res.status(200).json({ ok: true, autoReplySent: true });
    }

    // Contact message
    const name = String(body.name || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !message) {
      return res.status(400).json({ error: 'Name and message are required.' });
    }

    // 1. Notification to Sibsankar
    await transporter.sendMail({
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
    });

    // 2. Stylish Auto-reply confirmation to the sender
    await transporter.sendMail({
      from: `"Sibsankar Maity" <${gmailUser}>`,
      to: senderEmail,
      replyTo: gmailUser,
      subject: `Thanks for reaching out, ${name}! — Sibsankar Maity`,
      text: `Hi ${name},\n\nThank you for sending a message! I've received your note and will get back to you as soon as possible.\n\nYour message:\n"${message}"\n\nBest,\nSibsankar Maity`,
      html: buildAutoReplyHtml({
        avatarUrl,
        siteUrl: siteOrigin,
        badgeText: 'Message Received',
        heading: `Thanks for reaching out, ${name}!`,
        greetingHtml: `Hi <strong>${escapeHtml(name)}</strong>, I&apos;ve received your message and appreciate you getting in touch. Here&apos;s a copy of what you sent:`,
        highlightHtml: `<div style="white-space:pre-wrap;">${escapeHtml(message)}</div>`,
        closingText: "I'll review your note and get back to you as soon as possible.",
      }),
    });

    transporter.close();
    return res.status(200).json({ ok: true, autoReplySent: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      error: 'Failed to send email. Please try again or email directly.',
    });
  }
}
