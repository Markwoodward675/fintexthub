import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { account, databases, ID } from '@/lib/appwrite';

const resend = new Resend(process.env.RESEND_API_KEY);
const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const VERIFICATION_CODES_COLLECTION_ID = 'verification_codes';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    try {
      await databases.createDocument(
        DATABASE_ID,
        VERIFICATION_CODES_COLLECTION_ID,
        ID.unique(),
        {
          email,
          code,
          expiresAt,
          used: false
        }
      );
    } catch (dbErr: any) {
      console.error('Database error:', dbErr);
    }

    await resend.emails.send({
      from: process.env.NEXT_PUBLIC_FROM_EMAIL || 'noreply@fintexthub.com',
      to: email,
      subject: 'Your Verification Code - Finexthub',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #0ea5e9;">Welcome to Finexthub!</h2>
          <p>Your verification code is:</p>
          <div style="font-size: 32px; font-weight: bold; color: #0ea5e9; margin: 20px 0; padding: 15px; background: #f0f9ff; border-radius: 8px; text-align: center;">
            ${code}
          </div>
          <p>This code will expire in 10 minutes.</p>
          <p>If you didn't request this code, please ignore this email.</p>
        </div>
      `
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error sending verification code:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
