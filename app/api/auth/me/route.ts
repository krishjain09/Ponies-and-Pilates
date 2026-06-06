// app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/server/models/User';
import { verifyToken } from '@/lib/jwt';
import type { ApiResponse, AuthUser } from '@/types';

export async function GET(req: NextRequest) {
  try {
    const token =
      req.cookies.get('pp_token')?.value ||
      req.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json<ApiResponse>({ success: false, error: 'Not authenticated' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json<ApiResponse>({ success: false, error: 'Invalid or expired token' }, { status: 401 });
    }

    await connectDB();
    const user = await User.findById(payload.userId);
    if (!user || !user.isActive) {
      return NextResponse.json<ApiResponse>({ success: false, error: 'User not found' }, { status: 404 });
    }

    const authUser: AuthUser = {
      _id: user._id.toString(),
      fullName: user.fullName,
      mobile: user.mobile,
      email: user.email,
      role: user.role,
    };

    return NextResponse.json<ApiResponse<AuthUser>>({ success: true, data: authUser });
  } catch {
    return NextResponse.json<ApiResponse>({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
