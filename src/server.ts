import express from 'express';
import nodemailer from 'nodemailer';

const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/api/generate-magic-link', async (_req, res) => {
  const email = 'devkip8112@gmail.com'; // hardcoded
  const redirectUrl = 'https://www.the-groundskeeper.com/';
  const token = 'demo-token-456';
  const magicLink = `${redirectUrl}/magic-login/${token}`;
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  try {
    // Create a test account from Ethereal
    const testAccount = await nodemailer.createTestAccount();

    // Create a transporter with Ethereal credentials
    const transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure, // true for 465, false for other ports
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    // Send the email
    const info = await transporter.sendMail({
      from: '"Magic Login" <no-reply@example.com>',
      to: email,
      subject: 'Your Magic Login Link',
      html: `
        <p>Hello!</p>
        <p>Click the magic link to log in:</p>
        <a href="${magicLink}">${magicLink}</a>
        <p>This link expires at: ${expiresAt}</p>
      `,
    });

    // Preview URL to view the fake email
    const previewUrl = nodemailer.getTestMessageUrl(info);

    console.log(`Email preview: ${previewUrl}`);

    return res.json({ message: 'Magic link sent (preview only)', previewUrl });
  } catch (error) {
    console.error('Failed to send email:', error);
    return res.status(500).json({ error: 'Failed to send magic link email' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
