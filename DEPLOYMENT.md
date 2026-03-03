# DEPLOYMENT GUIDE

## 🚀 Deploy to Vercel (Recommended - 5 minutes)

### Step 1: Prepare Repository
```bash
git init
git add .
git commit -m "Initial Vezor MVP commit"
git remote add origin https://github.com/YOUR_USERNAME/vezor-mvp.git
git push -u origin main
```

### Step 2: Create Vercel Account & Connect
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Import your repository
4. Select Next.js as framework
5. Click "Deploy"

### Step 3: Set Environment Variables
In Vercel dashboard, go to Settings → Environment Variables:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vezor
JWT_SECRET=<copy-your-jwt-secret-from-.env.local>
NODE_ENV=production
```

### Step 4: Deploy
Click "Redeploy" and wait ~2 minutes. Your app is live! 🎉

---

## 📦 MongoDB Setup (Choose One)

### Option A: MongoDB Atlas (Cloud - Recommended)
1. Go to [mongodb.com/cloud](https://mongodb.com/cloud)
2. Create free account
3. Create new project
4. Create M0 (free) cluster
5. Add database user with password
6. Get connection string
7. Replace in `.env.local` and Vercel

Connection string format:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/vezor?retryWrites=true&w=majority
```

### Option B: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   
   **Windows:**
   ```bash
   mongod
   ```
   
   **macOS:**
   ```bash
   brew services start mongodb-community
   ```
   
   **Linux:**
   ```bash
   sudo systemctl start mongod
   ```

3. Connection string:
   ```
   mongodb://localhost:27017/vezor
   ```

---

## 🔧 Local Development

### First Run
```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Update MONGODB_URI in .env.local

# Start dev server
npm run dev
```

### Available Commands
```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🌐 Domain & SSL Setup

### Add Custom Domain (Vercel)
1. Go to Vercel project settings
2. Domains → Add domain
3. Follow DNS setup instructions
4. SSL certificate auto-generated (free!)

### Custom Domain Providers
- [Namecheap](https://namecheap.com)
- [GoDaddy](https://godaddy.com)
- [Google Domains](https://domains.google)

---

## 🔒 Production Security Checklist

- [ ] Generate strong JWT_SECRET: `openssl rand -base64 32`
- [ ] Set NODE_ENV=production in Vercel
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Use MongoDB Atlas with IP whitelist
- [ ] Strong database user password
- [ ] Enable 2FA on Vercel account
- [ ] Review API route error messages (no exposing internals)
- [ ] Set secure cookies (already configured)
- [ ] Regular dependency updates: `npm audit`

---

## 📊 Monitoring & Logs

### Vercel
- Analytics: Dashboard → Analytics tab
- Logs: Dashboard → Deployments → Logs
- Alerts: Settings → Alerts

### MongoDB Atlas
- Metrics: Cluster → Metrics
- Alerts: Alerts → Alert Settings
- Backups: Backup → Snapshots

---

## 💰 Cost Estimate (Monthly)

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel | ✅ Yes | $0 (generous free tier) |
| MongoDB Atlas | ✅ Yes | $0 (M0 cluster) |
| Custom Domain | ❌ No | $10-15 |
| **Total** | | $10-15 |

Upgrade as you need more resources. No locked-in contracts!

---

## 🐛 Troubleshooting

### Build fails on Vercel
```bash
# Check locally first
npm run build

# Clear cache and redeploy
# In Vercel: Deployments → ... → Redeploy with cache cleared
```

### Database connection errors
- Verify MONGODB_URI format
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct password
- Check NODE_ENV setting

### "No auth token" errors
- Clear cookies in browser (DevTools → Application → Cookies)
- Ensure JWT_SECRET matches production
- Check if token is expired (24h default)

---

## 📚 Resources

- [Vercel Deployment Docs](https://vercel.com/docs)
- [MongoDB Atlas Help](https://www.mongodb.com/docs/atlas/)
- [Next.js Production Checklist](https://nextjs.org/docs/deployment)
- [Security Best Practices](https://owasp.org/www-project-top-ten/)

---

## 🎯 Success Metrics

After deployment, monitor:
- Page load times (< 3s)
- Error rates (< 0.1%)
- Database query times (< 100ms)
- User session stability

You're ready to impress clients! 🚀
