import nodemailer from 'nodemailer';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT) || 587;

  if (host) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

export async function sendLeadNotification(lead) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP not configured' };
  }

  const recipient = process.env.NOTIFY_EMAIL?.trim() || 'dashydigital20@gmail.com';
  const sender = process.env.SMTP_USER.trim();

  const text = [
    `New Inquiry on Dashy Digital (${lead.referenceId})`,
    `----------------------------------------`,
    `Name: ${lead.fullName}`,
    `Business: ${lead.businessName || 'Not provided'}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Service: ${lead.service}`,
    `Source: ${lead.source}`,
    `Submitted: ${lead.submittedAt}`,
    ``,
    `Project Details:`,
    lead.projectDetails,
  ].join('\n');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #20202A; max-width: 600px;">
      <div style="background: #24117F; color: #FFFFFF; padding: 18px 24px; border-radius: 12px 12px 0 0;">
        <h2 style="margin: 0; font-size: 18px;">New Website Inquiry (${escapeHtml(lead.referenceId)})</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #E8E2FF;">Dashy Digital Marketing Agency</p>
      </div>
      <div style="border: 1px solid #E5E0FF; border-top: none; padding: 20px 24px; border-radius: 0 0 12px 12px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #56566A; width: 130px;"><strong>Full Name:</strong></td><td>${escapeHtml(lead.fullName)}</td></tr>
          <tr><td style="padding: 6px 0; color: #56566A;"><strong>Business:</strong></td><td>${escapeHtml(lead.businessName || 'Not provided')}</td></tr>
          <tr><td style="padding: 6px 0; color: #56566A;"><strong>Email:</strong></td><td><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #56566A;"><strong>Phone:</strong></td><td>${escapeHtml(lead.phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #56566A;"><strong>Service:</strong></td><td><strong>${escapeHtml(lead.service)}</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #56566A;"><strong>Submitted:</strong></td><td>${escapeHtml(lead.submittedAt)}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background: #F8F6FF; border-radius: 8px; border: 1px solid #E5E0FF;">
          <strong style="display: block; margin-bottom: 6px; color: #17143D;">Project Details:</strong>
          <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(lead.projectDetails)}</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Dashy Digital Website" <${sender}>`,
    to: recipient,
    replyTo: lead.email,
    subject: `New Inquiry [${lead.referenceId}] - ${lead.service} (${lead.fullName})`,
    text,
    html,
  });

  return { sent: true };
}
