import { NextRequest, NextResponse } from 'next/server';
import { connectDB, User } from '@/lib/db';
import { hashPassword, createToken, setAuthCookieOnResponse } from '@/lib/auth';
import { registerSchema } from '@/lib/validations';
import { ApiResponse } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const body = await request.json();

    // Validate input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.message,
        },
        { status: 400 }
      );
    }

    const { name, email, password } = validation.data;

    // Connect to database
    await connectDB();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'User already exists',
        },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const newUser = await User.create({
      name,
      email,
      passwordHash,
    });

    // Create token
    const token = createToken({
      userId: newUser._id.toString(),
      email: newUser.email,
    });

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        message: 'Registration successful',
        data: {
          userId: newUser._id,
          email: newUser.email,
          name: newUser.name,
        },
      },
      { status: 201 }
    );

    // Set cookie on response
    return setAuthCookieOnResponse(response, token);
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
