import { NextRequest, NextResponse } from 'next/server';
import { connectDB, Item } from '@/lib/db';
import { getAuthPayload } from '@/lib/auth';
import { createItemSchema } from '@/lib/validations';
import { ApiResponse } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const authPayload = await getAuthPayload();
    if (!authPayload) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = createItemSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.message },
        { status: 400 }
      );
    }

    await connectDB();

    const newItem = await Item.create({
      userId: authPayload.userId,
      ...validation.data,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Item created successfully',
        data: newItem,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create item error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse<ApiResponse>> {
  try {
    const authPayload = await getAuthPayload();
    if (!authPayload) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const items = await Item.find({ userId: authPayload.userId }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: items,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get items error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
