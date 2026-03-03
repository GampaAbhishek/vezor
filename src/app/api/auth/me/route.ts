import { NextResponse } from 'next/server';
import { connectDB, User } from '@/lib/db';
import { getAuthPayload } from '@/lib/auth';
import { ApiResponse } from '@/types';

export async function GET(): Promise<NextResponse<ApiResponse>> {
  try {
    const authPayload = await getAuthPayload();

    if (!authPayload) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized',
        },
        { status: 401 }
      );
    }

    // Connect to database
    await connectDB();

    // Get user without password
    const user = await User.findById(authPayload.userId).select('-passwordHash');

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
