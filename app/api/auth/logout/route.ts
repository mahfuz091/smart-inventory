import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Clear session or token (if stored in cookies)
    const response = NextResponse.json({ message: 'Logout successful' });
    response.cookies.set('token', '', { maxAge: 0 });
    return response;
  } catch (error) {
    return NextResponse.json({ message: 'Logout failed', error: error.message }, { status: 500 });
  }
}