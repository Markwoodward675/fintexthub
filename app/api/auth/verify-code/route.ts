import { NextResponse } from 'next/server';
import { account, databases } from '@/lib/appwrite';
import { Query } from 'node-appwrite';

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const VERIFICATION_CODES_COLLECTION_ID = 'verification_codes';

export async function POST(request: Request) {
  try {
    const { email, code } = await request.json();

    const now = new Date().toISOString();
    const response = await databases.listDocuments(
      DATABASE_ID,
      VERIFICATION_CODES_COLLECTION_ID,
      [
        Query.equal('email', email),
        Query.equal('code', code),
        Query.equal('used', false),
        Query.greaterThan('expiresAt', now)
      ]
    );

    if (response.documents.length === 0) {
      return NextResponse.json({ success: false, error: 'Invalid or expired code' }, { status: 400 });
    }

    const document = response.documents[0];

    await databases.updateDocument(
      DATABASE_ID,
      VERIFICATION_CODES_COLLECTION_ID,
      document.$id,
      { used: true }
    );

    try {
      const user = await account.get();
      await account.updateEmailVerification();
    } catch (accErr: any) {
      console.error('Account update error:', accErr);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error verifying code:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
