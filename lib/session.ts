import { NextRequest, NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'default_secret';

export function getSession(req: NextRequest) {
  const token = req.cookies.get('token');
  if (!token) return null;

  try {
    const decoded = verify(token, SECRET_KEY);
    return decoded;
  } catch (error) {
    return null;
  }
}

export function setSession(res: NextResponse, token: string) {
  res.cookies.set('token', token, { httpOnly: true, secure: true, maxAge: 3600 });
}