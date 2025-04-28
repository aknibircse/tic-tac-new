import nodemailer from 'nodemailer';
import { generateOTP } from '@/lib/auth';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

// Create the email transporter based on environment variables
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST,
    port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
    secure: process.env.EMAIL_SERVER_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASSWORD,
    },
  });
};

/**
 * Send an email using nodemailer
 */
export async function sendEmail(options: EmailOptions): Promise<void> {
  try {
    const transporter = createTransporter();
    
    await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
      to: options.to,
      subject: options.subject,
      text: options.text || '',
      html: options.html,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
}

/**
 * Generate and send a verification email with OTP
 */
export async function sendVerificationEmail(
  email: string, 
  name: string, 
  otp: string
): Promise<void> {
  const subject = 'Verify Your Email - Tic Tac Toe Game';
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Verify Your Email Address</h2>
      <p>Hello ${name},</p>
      <p>Thank you for registering with Tic Tac Toe Game. To complete your registration, please use the following verification code:</p>
      
      <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 8px; margin: 20px 0;">
        ${otp}
      </div>
      
      <p>This code will expire in ${parseInt(process.env.OTP_EXPIRY || '600') / 60} minutes.</p>
      <p>If you didn't request this verification, you can safely ignore this email.</p>
      <p>Best regards,<br>The Tic Tac Toe Team</p>
    </div>
  `;
  
  const text = `
    Verify Your Email Address
    
    Hello ${name},
    
    Thank you for registering with Tic Tac Toe Game. To complete your registration, please use the following verification code:
    
    ${otp}
    
    This code will expire in ${parseInt(process.env.OTP_EXPIRY || '600') / 60} minutes.
    
    If you didn't request this verification, you can safely ignore this email.
    
    Best regards,
    The Tic Tac Toe Team
  `;
  
  await sendEmail({
    to: email,
    subject,
    html,
    text,
  });
}

/**
 * Send a password reset email
 */
export async function sendPasswordResetEmail(
  email: string,
  name: string,
  resetToken: string
): Promise<void> {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${resetToken}`;
  const subject = 'Reset Your Password - Tic Tac Toe Game';
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Reset Your Password</h2>
      <p>Hello ${name},</p>
      <p>We received a request to reset your password. Click the button below to create a new password:</p>
      
      <div style="text-align: center; margin: 25px 0;">
        <a href="${resetUrl}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
      </div>
      
      <p>Or copy and paste this link in your browser:</p>
      <p style="word-break: break-all;">${resetUrl}</p>
      
      <p>This link will expire in ${parseInt(process.env.JWT_RESET_EXPIRY || '1800') / 60} minutes.</p>
      <p>If you didn't request a password reset, you can safely ignore this email.</p>
      <p>Best regards,<br>The Tic Tac Toe Team</p>
    </div>
  `;
  
  const text = `
    Reset Your Password
    
    Hello ${name},
    
    We received a request to reset your password. Please use the following link to create a new password:
    
    ${resetUrl}
    
    This link will expire in ${parseInt(process.env.JWT_RESET_EXPIRY || '1800') / 60} minutes.
    
    If you didn't request a password reset, you can safely ignore this email.
    
    Best regards,
    The Tic Tac Toe Team
  `;
  
  await sendEmail({
    to: email,
    subject,
    html,
    text,
  });
}

/**
 * Generate and send a new OTP for verification
 */
export async function sendNewOTP(email: string, name: string): Promise<string> {
  // Generate new OTP
  const otp = generateOTP(parseInt(process.env.OTP_LENGTH || '6'));
  
  // Send verification email with the OTP
  await sendVerificationEmail(email, name, otp);
  
  return otp;
}

