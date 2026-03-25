const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER || process.env.EMAIL_USER,
    pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
  },
});

// Send OTP email
const sendOTPEmail = async (email, otp) => {
  
  console.log(' ********* OTP FOR PASSWORD RESET *********');
  console.log(` Email: ${email.padEnd(35)}      `);
  console.log(` OTP: ${otp.padEnd(39)} ║`);
  console.log(' Expires in: 10 minutes                 ');

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.SMTP_USER || 'noreply@scholarly.edu',
    to: email,
    subject: 'Password Reset OTP - Scholarly',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Password Reset Request</h2>
        <p>You requested a password reset for your Scholarly account.</p>
        <p>Your OTP code is: <strong>${otp}</strong></p>
        <p>This code will expire in 10 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <br>
        <p>Best regards,<br>Scholarly Team</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(' Email sent successfully');
  } catch (error) {
    console.warn('  Email sending failed (but OTP is valid - check console above)');
    console.warn(' Tip: Setup Gmail credentials in .env to enable email sending');
  }
};

module.exports = {
  sendOTPEmail,
};