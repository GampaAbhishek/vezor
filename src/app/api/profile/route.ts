import { NextRequest, NextResponse } from 'next/server';
import { connectDB, User } from '@/lib/db';
import { getAuthPayload } from '@/lib/auth';
import { updateProfileSchema } from '@/lib/validations';
import { ApiResponse } from '@/types';

export async function PUT(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const authPayload = await getAuthPayload();
    if (!authPayload) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = updateProfileSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.message },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findByIdAndUpdate(
      authPayload.userId,
      { ...validation.data, updatedAt: new Date() },
      { new: true }
    ).select('-passwordHash');

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Profile updated successfully',
        data: user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
