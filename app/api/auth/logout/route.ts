// app/api/auth/logout/route.ts
import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/types';

export async function POST() {
  const response = NextResponse.json<ApiResponse>(
    { success: true, message: 'Logged out successfully' },
    { status: 200 }
  );
  response.cookies.set('pp_token', '', { maxAge: 0, path: '/' });
  return response;
}
