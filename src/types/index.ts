import { ObjectId } from 'mongoose';

// User type
export interface User {
  _id: ObjectId;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

// Item type
export interface Item {
  _id: ObjectId;
  userId: ObjectId;
  name: string;
  description: string;
  category: string;
  price: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

// Auth payload (from JWT token)
export interface AuthPayload {
  userId: string;
  email: string;
  iat?: number;
  exp?: number;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

// Request with user context
export interface RequestWithUser extends Request {
  user?: AuthPayload;
}
