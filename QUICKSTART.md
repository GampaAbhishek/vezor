# QUICKSTART GUIDE

Get your Vezor MVP running in **5 minutes**.

## ⚡ The 5-Minute Setup

### 1️⃣ Install Dependencies (1 min)
```bash
npm install
```

### 2️⃣ Create Environment File (30 sec)
```bash
cp .env.example .env.local
```

### 3️⃣ Add MongoDB Connection (1 min)

Edit `.env.local`:

```env
# Option A: Local MongoDB (if you have it running)
MONGODB_URI=mongodb://localhost:27017/vezor

# Option B: MongoDB Atlas (cloud)
# 1. Go to mongodb.com/cloud
# 2. Create free M0 cluster
# 3. Get connection string
# 4. Replace below:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vezor

# Generate JWT Secret
JWT_SECRET=$(openssl rand -base64 32)
```

### 4️⃣ Start Development Server (1 min)
```bash
npm run dev
```

### 5️⃣ Visit Your App! (30 sec)
```
http://localhost:3000
```

---

## 🎯 Test the App End-to-End

### Create Account
1. Click "Create Account"
2. Fill in details:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Password: `Test1234!`
3. Click "Sign Up"

### Create an Item
1. Navigate to "Items"
2. Click "+ Add Item"
3. Fill in:
   - Name: `Laptop`
   - Category: `Electronics`
   - Price: `1299.99`
   - Status: `Active`
4. Click "Create"

### Edit Item
1. Click edit icon next to item
2. Change price to `999.99`
3. Click "Update"

### Delete Item
1. Click delete (trash) icon
2. Confirm deletion

### View Profile
1. Click user dropdown (top-right)
2. Click "Profile Settings"
3. Update name or email
4. Click "Save Changes"

### Logout
1. Click user dropdown (top-right)
2. Click "Sign Out"
3. You're redirected to login page

---

## 📂 Project Structure Reference

```
vezor-mvp/
├── src/
│   ├── app/               # Next.js pages & API routes
│   │   ├── (auth)/       # Login/Register pages
│   │   ├── (protected)/  # Dashboard pages (protected)
│   │   └── api/          # API endpoints
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── dashboard/    # Dashboard components
│   │   └── forms/        # Form components
│   ├── lib/              # Utilities
│   │   ├── db.ts         # MongoDB/Mongoose
│   │   ├── auth.ts       # JWT/password
│   │   ├── validations.ts # Zod schemas
│   │   └── utils.ts      # Helpers
│   ├── types/            # TypeScript types
│   ├── hooks/            # React hooks
│   └── middleware.ts     # Route protection
├── .env.example          # Environment template
├── .env.local            # Your secrets (git-ignored)
├── next.config.ts        # Next.js config
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind config
└── package.json          # Dependencies
```

---

## 💻 Common Commands

```bash
# Start development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Watch for errors
npm run dev  # Already includes watch mode!
```

---

## 🔑 Key Files to Know

### Pages
- [src/app/page.tsx](../src/app/page.tsx) - Landing page
- [src/app/(auth)/auth/login/page.tsx](../src/app/(auth)/auth/login/page.tsx) - Login
- [src/app/(auth)/auth/register/page.tsx](../src/app/(auth)/auth/register/page.tsx) - Register
- [src/app/(protected)/dashboard/page.tsx](../src/app/(protected)/dashboard/page.tsx) - Dashboard

### API Routes
- [src/app/api/auth/login/route.ts](../src/app/api/auth/login/route.ts) - Login endpoint
- [src/app/api/auth/register/route.ts](../src/app/api/auth/register/route.ts) - Register endpoint
- [src/app/api/items/route.ts](../src/app/api/items/route.ts) - Items CRUD

### Core Logic
- [src/lib/auth.ts](../src/lib/auth.ts) - JWT & password utilities
- [src/lib/db.ts](../src/lib/db.ts) - Database models & connection
- [src/middleware.ts](../src/middleware.ts) - Route protection

---

## 🎨 Customize

### Change Primary Color
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#YOUR_COLOR',  // Currently #6366F1 (Indigo)
}
```

### Change App Name
Edit:
- [src/app/layout.tsx](../src/app/layout.tsx) - Page title
- [src/app/page.tsx](../src/app/page.tsx) - Brand name
- [src/components/dashboard/Header.tsx](../src/components/dashboard/Header.tsx) - Logo

### Add New Page
1. Create `src/app/new-page/page.tsx`:
```tsx
export default function NewPage() {
  return <h1>New Page</h1>;
}
```
2. Run `npm run dev`
3. Visit `http://localhost:3000/new-page`

### Add New API Endpoint
1. Create `src/app/api/new/route.ts`:
```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello' });
}
```
2. Run `npm run dev`
3. Visit `http://localhost:3000/api/new`

---

## 🐛 Common Issues & Solutions

### "MONGODB_URI not set"
**Fix:** Add `MONGODB_URI` to `.env.local`
```bash
cp .env.example .env.local
# Edit .env.local with your MongoDB connection
```

### "Can't connect to MongoDB"
**Fix:** Ensure MongoDB is running or Atlas connection is valid
```bash
# If local MongoDB:
mongod  # Start MongoDB service

# If Atlas:
# Check username/password and IP whitelist
```

### "Module not found"
**Fix:** Reinstall dependencies
```bash
rm -rf node_modules
npm install
```

### "Port 3000 already in use"
**Fix:** Use different port
```bash
npm run dev -- -p 3001
```

### Styles not loading
**Fix:** Run Tailwind build
```bash
npm install
# Styles auto-rebuild on save
```

---

## 📚 Learn More

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs
- **TailwindCSS**: https://tailwindcss.com/docs
- **MongoDB**: https://docs.mongodb.com
- **JWT**: https://jwt.io

---

## 🚀 Ready to Deploy?

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step Vercel deployment (takes 5 minutes!)

---

## 🎓 Next Steps

1. **Explore the code** - Read through key files
2. **Customize** - Change colors, names, add pages
3. **Add features** - Items don't stop you!
4. **Deploy** - Get it on the web
5. **Impress clients** - Show them what you built! 🎉

---

## 💬 Need Help?

- 📖 Read [README.md](./README.md)
- 🏛️ Understand architecture in [ARCHITECTURE.md](./ARCHITECTURE.md)
- 🚀 Deploy with [DEPLOYMENT.md](./DEPLOYMENT.md)
- 🔍 Check [package.json](./package.json) for dependencies

**Happy coding! 🚀**
