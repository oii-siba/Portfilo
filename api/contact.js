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
  const wordmarkUrl = siteUrl ? `${siteUrl}/images/siba-wordmark.png` : '';
  return `
    <div style="background-color:#F1F1EF;padding:28px 12px;font-family:-apple-system,BlinkMacSystemFont,'DM Sans','Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111111;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;background-color:#FFFFFF;background-image:linear-gradient(to right,rgba(17,17,17,0.04) 1px,transparent 1px),linear-gradient(to bottom,rgba(17,17,17,0.04) 1px,transparent 1px);background-size:24px 24px;border:1.5px solid #111111;border-radius:18px;overflow:hidden;">
        <!-- Top Editorial Bar -->
        <tr>
          <td style="padding:16px 24px;border-bottom:1px solid rgba(17,17,17,0.12);background-color:rgba(255,255,255,0.88);">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
              <tr>
                <td valign="middle">
                  <table role="presentation" cellpadding="0" cellspacing="0">
                    <tr>
                      <td valign="middle">
                        <img
                          src="${escapeHtml(avatarUrl)}"
                          alt="Sibsankar Maity"
                          width="42"
                          height="42"
                          style="width:42px;height:42px;border-radius:50%;object-fit:cover;border:1.5px solid #111111;display:block;"
                        />
                      </td>
                      <td valign="middle" style="padding-left:10px;">
                        ${
                          wordmarkUrl
                            ? `<img src="${escapeHtml(wordmarkUrl)}" alt="Siba" height="22" style="height:22px;width:auto;display:block;" />`
                            : `<span style="font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:400;color:#111111;">Siba</span>`
                        }
                      </td>
                    </tr>
                  </table>
                </td>
                <td align="right" valign="middle">
                  <span style="display:inline-block;white-space:nowrap;padding:5px 11px;border-radius:999px;background-color:rgba(34,197,94,0.12);color:#15803d;border:1px solid rgba(21,128,61,0.28);font-family:'Courier New',monospace;font-size:11px;font-weight:700;letter-spacing:0.03em;">
                    ● ${escapeHtml(badgeText)}
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Bauhaus Accent Strip + Hero Header -->
        <tr>
          <td style="padding:26px 24px 10px;">
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:14px;">
              <tr>
                <td valign="middle" style="padding-right:6px;">
                  <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background-color:#FF873D;"></span>
                </td>
                <td valign="middle" style="padding-right:10px;">
                  <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background-color:#F43F46;"></span>
                </td>
                <td valign="middle">
                  <span style="font-family:'Courier New',monospace;font-size:11px;font-weight:700;color:#555555;letter-spacing:0.06em;text-transform:uppercase;">
                    Sibsankar Maity · Portfolio
                  </span>
                </td>
              </tr>
            </table>

            <h1 style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.12;color:#111111;letter-spacing:-0.015em;">
              ${escapeHtml(heading)}
            </h1>
            <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#3f3f46;">
              ${greetingHtml}
            </p>
          </td>
        </tr>

        <!-- Highlighted Message / Slot Card -->
        <tr>
          <td style="padding:0 24px 20px;">
            <div style="background-color:#F8F8F6;border:1.25px solid #111111;border-left:4px solid #064BFF;border-radius:12px;padding:15px 18px;font-size:14px;line-height:1.65;color:#111111;">
              ${highlightHtml}
            </div>
          </td>
        </tr>

        <!-- Closing & Action Pills -->
        <tr>
          <td style="padding:0 24px 26px;">
            <p style="margin:0 0 20px;font-size:14.5px;line-height:1.65;color:#3f3f46;">
              ${escapeHtml(closingText)}
            </p>

            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-right:8px;padding-bottom:6px;">
                  <a href="${escapeHtml(portfolioHref)}" style="display:inline-block;white-space:nowrap;padding:10px 18px;border-radius:999px;background-color:#064BFF;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;border:1.25px solid #064BFF;">
                    Visit Portfolio →
                  </a>
                </td>
                <td style="padding-right:8px;padding-bottom:6px;">
                  <a href="https://github.com/oii-siba" style="display:inline-block;white-space:nowrap;padding:10px 16px;border-radius:999px;background-color:#FFFFFF;color:#111111;text-decoration:none;font-size:13px;font-weight:600;border:1.25px solid #111111;">
                    GitHub
                  </a>
                </td>
                <td style="padding-bottom:6px;">
                  <a href="https://x.com/Siba0798" style="display:inline-block;white-space:nowrap;padding:10px 16px;border-radius:999px;background-color:#FFFFFF;color:#111111;text-decoration:none;font-size:13px;font-weight:600;border:1.25px solid #111111;">
                    X / Twitter
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:14px 24px;border-top:1px solid rgba(17,17,17,0.12);background-color:#F8F8F6;">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
              <tr>
                <td style="font-family:'Courier New',monospace;font-size:11px;color:#52525b;">
                  Purba Medinipur, WB, India
                </td>
                <td align="right" style="font-family:'Courier New',monospace;font-size:11px;color:#52525b;">
                  Available for freelance
                </td>
              </tr>
            </table>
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
