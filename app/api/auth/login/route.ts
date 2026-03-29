/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import {prisma} from '@/lib/client/prisma';
import { sign } from 'jsonwebtoken';
import { setSession } from '@/lib/session';

const SECRET_KEY = process.env.JWT_SECRET || 'default_secret';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Generate JWT
    const token = sign({ userId: user.id }, SECRET_KEY, { expiresIn: '1h' });
    const response = NextResponse.json({ message: 'Login successful' });
    setSession(response, token);
    return response;
  } catch (error: any) {
    return NextResponse.json({ message: 'Login failed', error: error?.message }, { status: 500 });
  }
}