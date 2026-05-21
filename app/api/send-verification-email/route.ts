import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json();
    
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: 'emie.farrell@ethereal.email',
        pass: 'DgAFnzWEZCAVV4QquQ',
      },
    });
    
    const mailOptions = {
      from: 'Finexthub <no-reply@finexthub.com>',
      to: email,
      subject: 'Verify your Finexthub account',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%); padding: 40px; text-align: center;">
            <h1 style="color: white; margin: 0;">Welcome to Finexthub!</h1>
          </div>
          <div style="padding: 40px; background: #f8fafc;">
            <h2 style="color: #1e293b;">Hi ${name || 'User'},</h2>
            <p style="color: #64748b; line-height: 1.6;">
              Thank you for signing up for Finexthub! Please use the verification code below to complete your registration:
            </p>
            <div style="background: white; border: 2px solid #0ea5e9; border-radius: 12px; padding: 24px; text-align: center; margin: 32px 0;">
              <h3 style="color: #0ea5e9; font-size: 36px; margin: 0; letter-spacing: 8px;">${verificationCode}</h3>
            </div>
            <p style="color: #64748b; line-height: 1.6;">
              This code will expire in 15 minutes. If you didn't sign up for Finexthub, you can ignore this email.
            </p>
            <p style="color: #64748b; margin-top: 32px;">
              Best regards,<br/>
              The Finexthub Team
            </p>
          </div>
        </div>
      `,
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Verification email sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    
    return NextResponse.json({ 
      success: true, 
      verificationCode,
      previewUrl: nodemailer.getTestMessageUrl(info)
    });
  } catch (error) {
    console.error('Error sending verification email:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send verification email' },
      { status: 500 }
    );
  }
}
