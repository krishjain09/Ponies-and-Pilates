// app/api/auth/signup/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/server/models/User';
import { signToken } from '@/lib/jwt';
import type { ApiResponse, AuthUser, SignupPayload } from '@/types';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body: SignupPayload = await req.json();
    const { fullName, mobile, password, email } = body;

    // Validate required fields
    if (!fullName || !mobile || !password) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Full name, mobile, and password are required' },
        { status: 400 }
      );
    }

    // Validate Indian mobile number
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(mobile)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Please enter a valid 10-digit Indian mobile number' },
        { status: 400 }
      );
    }

    // Password strength
    if (password.length < 8) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    // Check if mobile already exists
    const existingUser = await User.findOne({ mobile });
    if (existingUser) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'An account with this mobile number already exists' },
        { status: 409 }
      );
    }

    // Create user — passwordHash field will be bcrypt-hashed via pre-save hook
    const newUser = await User.create({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email?.trim() || undefined,
      passwordHash: password,
    });

    const token = signToken({
      userId: newUser._id.toString(),
      mobile: newUser.mobile,
      role: newUser.role,
    });

    const authUser: AuthUser = {
      _id: newUser._id.toString(),
      fullName: newUser.fullName,
      mobile: newUser.mobile,
      email: newUser.email,
      role: newUser.role,
    };

    const response = NextResponse.json<ApiResponse<{ user: AuthUser; token: string }>>(
      {
        success: true,
        data: { user: authUser, token },
        message: 'Account created successfully! Welcome to the herd 🐴',
      },
      { status: 201 }
    );

    // Set HTTP-only cookie for secure token storage
    response.cookies.set('pp_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error: unknown) {
    console.error('[SIGNUP ERROR]', error);
    const msg = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json<ApiResponse>(
      { success: false, error: msg },
      { status: 500 }
    );
  }
}
