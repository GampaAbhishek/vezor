# Vezor MVP - Production-Ready SaaS Dashboard

## 🎯 Overview

A **production-ready MVP SaaS Dashboard** built with:
- **Next.js 15** (App Router) + TypeScript
- **MongoDB** (Mongoose) for data persistence
- **shadcn/ui** + TailwindCSS for stunning UI
- **JWT Authentication** with bcrypt password hashing
- **SOLID Principles** for maintainable code

Perfect for impressing clients and investors with modern, clean, deployment-ready code.

## ✨ Features

### Authentication
- Email/Password registration and login
- JWT token-based auth (24h expiry)
- httpOnly cookies for secure session management
- Protected routes with Next.js middleware
- Automatic redirect to login for unauthenticated users

### Dashboard
- Beautiful sidebar navigation
- Real-time stats cards
- User profile management
- Dark/Light theme ready

### Items Management (CRUD)
- Create, Read, Update, Delete items
- Modal-based forms for seamless UX
- Real-time list updates
- Status indicators (active/inactive)

### API
- RESTful endpoints following REST conventions
- Input validation with Zod
- Error handling and proper HTTP status codes
- Separation of concerns (auth, items, profile)

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env.local` from `.env.example`:**
   ```bash
   cp .env.example .env.local
   ```

3. **Update MongoDB URI and JWT Secret in `.env.local`**

4. **Run development server:**
   ```bash
   npm run dev
   ```

Visit [http://localhost:3000](http://localhost:3000)

## 📱 Deployment on Vercel

```bash
vercel deploy --prod
```

Set environment variables in Vercel dashboard:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Secure JWT secret

---

**Built with ❤️ for developers who want to ship fast and impress clients.**
