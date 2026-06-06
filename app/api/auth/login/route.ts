// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/server/models/User';
import { signToken } from '@/lib/jwt';
import type { ApiResponse, AuthUser, LoginPayload } from '@/types';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body: LoginPayload = await req.json();
    const { mobile, password } = body;

    if (!mobile || !password) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Mobile number and password are required' },
        { status: 400 }
      );
    }

    // Fetch user WITH passwordHash (it's select: false by default)
    const user = await User.findOne({ mobile: mobile.trim() }).select('+passwordHash');
    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'No account found with this mobile number' },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Your account has been deactivated. Please contact support.' },
        { status: 403 }
      );
    }

    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Incorrect password' },
        { status: 401 }
      );
    }

    const token = signToken({
      userId: user._id.toString(),
      mobile: user.mobile,
      role: user.role,
    });

    const authUser: AuthUser = {
      _id: user._id.toString(),
      fullName: user.fullName,
      mobile: user.mobile,
      email: user.email,
      role: user.role,
    };

    const response = NextResponse.json<ApiResponse<{ user: AuthUser; token: string }>>(
      {
        success: true,
        data: { user: authUser, token },
        message: `Welcome back, ${user.fullName.split(' ')[0]}! 🐴`,
      },
      { status: 200 }
    );

    response.cookies.set('pp_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch (error: unknown) {
    console.error('[LOGIN ERROR]', error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
