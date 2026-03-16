# 🚀 GitHub to Vercel Deployment Guide

## 📦 Environment Variables Required

Before deploying, you need these environment variables. Copy and fill them in.

### **Required Environment Variables**

```env
# ==========================================
# DATABASE (Supabase)
# ==========================================
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# ==========================================
# AI INTEGRATION (Anthropic Claude)
# ==========================================
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx

# ==========================================
# AUTHENTICATION (NextAuth)
# ==========================================
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-generated-secret-here-min-32-chars

# ==========================================
# DATABASE CONNECTION (Optional - if using direct PostgreSQL)
# ==========================================
DATABASE_URL=postgresql://user:password@host:5432/database

# ==========================================
# EMAIL (Optional - for email notifications)
# ==========================================
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@tenderprocure.com

# ==========================================
# PAYMENTS (Optional - Stripe)
# ==========================================
STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx

# ==========================================
# FILE STORAGE (Optional - AWS S3)
# ==========================================
AWS_ACCESS_KEY_ID=xxxxxxxxxxxxx
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxx
AWS_REGION=us-east-1
AWS_S3_BUCKET=tender-procure-documents

# ==========================================
# ANALYTICS (Optional)
# ==========================================
NEXT_PUBLIC_GTAG_ID=G-XXXXXXXXXX
SENTRY_AUTH_TOKEN=xxxxxxxxxxxxx

# ==========================================
# API CONFIGURATION
# ==========================================
NEXT_PUBLIC_API_URL=https://your-domain.vercel.app/api
API_RATE_LIMIT=100

# ==========================================
# ENVIRONMENT
# ==========================================
NODE_ENV=production
NEXT_PUBLIC_APP_ENV=production
```

---

## 📋 Environment Variables Explanation

### **Critical (Must Have)**

| Variable | Source | Purpose | Example |
|----------|--------|---------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard | Database connection | `https://abc.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard | Database authentication | `eyJhbG...` |
| `ANTHROPIC_API_KEY` | console.anthropic.com | AI features (Claude) | `sk-ant-...` |
| `NEXTAUTH_SECRET` | Generate: `openssl rand -base64 32` | Session security | Auto-generated |
| `NEXTAUTH_URL` | Your Vercel domain | Auth callback URL | `https://app.vercel.app` |

### **Optional (Nice to Have)**

| Variable | Purpose | When Needed |
|----------|---------|------------|
| `DATABASE_URL` | Direct DB connection | Using non-Supabase PostgreSQL |
| `SMTP_*` | Email sending | Notifications & alerts |
| `STRIPE_*` | Payments | Payment processing |
| `AWS_*` | File storage | Document uploads |
| `SENTRY_*` | Error tracking | Production monitoring |
| `GTAG_ID` | Analytics | User tracking |

---

## 🐙 Step 1: Prepare Your GitHub Repository

### **1a. Create a new GitHub repository**

```bash
# Go to github.com and create a new repository
# Name: tender-procure
# Description: Enterprise Tender Procurement Platform
# Privacy: Public (or Private, your choice)
# DO NOT initialize with README (we have one)
```

### **1b. Initialize git locally**

```bash
cd /home/claude/tender-platform

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "feat: Initial TenderProcure platform release

- Complete tender procurement platform
- AI-powered contract analysis
- Vendor marketplace
- Real-time analytics
- Enterprise-grade security"

# Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/tender-procure.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### **1c. Verify on GitHub**

Visit `https://github.com/YOUR_USERNAME/tender-procure` and confirm all files are there.

---

## 🚀 Step 2: Deploy to Vercel

### **2a. Connect Vercel to GitHub**

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Click **"Import Git Repository"**
4. Authorize GitHub (if not already)
5. Select your **tender-procure** repository
6. Click **"Import"**

### **2b. Configure Project Settings**

In Vercel project settings:

**Framework**: Next.js (should be auto-detected)
**Root Directory**: ./ (current directory)
**Build Command**: `npm run build`
**Output Directory**: `.next`

### **2c. Add Environment Variables**

In Vercel **Settings → Environment Variables**, add these:

```
NEXT_PUBLIC_SUPABASE_URL          (from Supabase)
NEXT_PUBLIC_SUPABASE_ANON_KEY     (from Supabase)
SUPABASE_SERVICE_ROLE_KEY         (from Supabase)
ANTHROPIC_API_KEY                 (from Anthropic)
NEXTAUTH_SECRET                   (generate new)
NEXTAUTH_URL                       (your Vercel domain)
DATABASE_URL                       (if using direct PostgreSQL)
```

**For NEXTAUTH_URL**, Vercel will auto-assign a domain like:
```
https://tender-procure.vercel.app
```

But you can add a custom domain later.

### **2d. Deploy**

Click **"Deploy"** and wait 2-3 minutes.

### **2e. Verify Deployment**

Once deployed:
- ✅ Your app is live at `https://tender-procure.vercel.app`
- ✅ All pages load correctly
- ✅ API routes work
- ✅ Database connects successfully

---

## 🔑 Getting Each Environment Variable

### **Supabase Keys**

1. Go to [supabase.com](https://supabase.com)
2. Create a new project (or use existing)
3. Go to **Settings → Database → Connection string**
4. Copy `NEXT_PUBLIC_SUPABASE_URL` (the base URL)
5. Go to **Settings → API → Project API keys**
6. Copy `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
7. Copy `service_role secret` key → `SUPABASE_SERVICE_ROLE_KEY`

### **Anthropic API Key**

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in or create account
3. Go to **API Keys**
4. Click **"Create Key"**
5. Copy the key → `ANTHROPIC_API_KEY`
6. **WARNING**: Save this securely, you won't see it again!

### **NextAuth Secret**

Generate a new random secret:

```bash
# macOS/Linux
openssl rand -base64 32

# Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object {[byte](Get-Random -Maximum 256)}))
```

Copy output → `NEXTAUTH_SECRET`

### **NextAuth URL**

After Vercel deployment, it will be:
```
https://tender-procure.vercel.app
```

Or with custom domain:
```
https://yourdomain.com
```

---

## 📝 Creating .env.local for Local Development

Create file in project root:

```bash
cd /path/to/tender-procure

# Create .env.local
cat > .env.local << 'EOF'
# Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_key_here

# AI
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-here

# Local testing
NODE_ENV=development
NEXT_PUBLIC_APP_ENV=development
EOF
```

Then test locally:
```bash
npm install
npm run dev
# Visit http://localhost:3000
```

---

## 🔄 GitHub & Vercel Integration

### **Auto-deployment on Git Push**

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes locally
git add .
git commit -m "feat: Add new feature"
git push origin main

# Vercel automatically deploys!
# Check deployment at: https://vercel.com/your-account/tender-procure
```

### **Preview Deployments**

For pull requests, Vercel creates preview URLs:

```bash
# Create a branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "feature: new feature"

# Push to GitHub
git push origin feature/new-feature

# Create pull request on GitHub
# Vercel creates preview URL automatically
```

### **View Deployment Logs**

In Vercel dashboard:
1. Go to your project
2. Click **"Deployments"**
3. Click on any deployment
4. View **Build logs** or **Runtime logs**

---

## 🐛 Troubleshooting

### **Issue: Build Fails on Vercel**

**Solution**: Check build logs
```
Vercel Dashboard → Deployments → [Your Deployment] → Logs
```

Common issues:
- Missing environment variables
- Node.js version incompatible
- Dependencies not installed

### **Issue: Environment Variables Not Working**

**Check**:
1. Variables are set in Vercel **Settings → Environment Variables**
2. Variables use correct casing (case-sensitive)
3. Redeploy after adding/changing variables
4. Use `NEXT_PUBLIC_` prefix for client-side vars

### **Issue: Database Connection Failed**

**Check**:
1. Supabase project is active
2. `NEXT_PUBLIC_SUPABASE_URL` is correct
3. `NEXT_PUBLIC_SUPABASE_ANON_KEY` is valid
4. Database has required tables

### **Issue: AI Analysis Not Working**

**Check**:
1. `ANTHROPIC_API_KEY` is set and valid
2. API key has not expired
3. Account has credits

---

## 📊 Complete Deployment Checklist

### **Before Pushing to GitHub**
- [ ] All dependencies are in `package.json`
- [ ] `.env.example` has all required variables
- [ ] `.gitignore` excludes `.env.local`
- [ ] No secrets committed to git
- [ ] README.md is up to date
- [ ] Code is tested locally
- [ ] Build succeeds: `npm run build`

### **Setting Up GitHub**
- [ ] Create GitHub repository
- [ ] Initialize git locally
- [ ] Add remote origin
- [ ] Push to GitHub
- [ ] Verify files on GitHub

### **Configuring Vercel**
- [ ] Connect Vercel to GitHub
- [ ] Import tender-procure repository
- [ ] Verify build settings
- [ ] Add all environment variables
- [ ] Update NEXTAUTH_URL to Vercel domain

### **Final Deployment**
- [ ] Click Deploy in Vercel
- [ ] Wait for build (2-3 minutes)
- [ ] Verify deployment
- [ ] Test all pages work
- [ ] Test AI features
- [ ] Check database connection
- [ ] Monitor logs for errors

### **Post-Deployment**
- [ ] Update git tags
- [ ] Add custom domain (optional)
- [ ] Set up monitoring
- [ ] Configure analytics
- [ ] Set up email notifications

---

## 🎯 Quick Reference Commands

```bash
# GitHub Setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/tender-procure.git
git push -u origin main

# Local Testing
npm install
npm run dev
# Visit http://localhost:3000

# Build for Production
npm run build
npm start

# Check Build
npm run lint
npm run build -- --debug

# Push Updates
git add .
git commit -m "Update message"
git push origin main
# Vercel auto-deploys!
```

---

## 🔐 Security Best Practices

### **DO**
- ✅ Keep secrets in environment variables only
- ✅ Use different keys for dev/staging/production
- ✅ Rotate keys regularly
- ✅ Use `.gitignore` for `.env.local`
- ✅ Never commit `.env` files
- ✅ Use Vercel's environment variable encryption

### **DON'T**
- ❌ Commit API keys to GitHub
- ❌ Share secrets in chat/email
- ❌ Use same keys for all environments
- ❌ Hardcode secrets in code
- ❌ Share credentials with team members
- ❌ Use production keys for testing

---

## 📞 Support Resources

### **Vercel**
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Vercel GitHub Integration](https://vercel.com/docs/concepts/git)

### **GitHub**
- [GitHub Documentation](https://docs.github.com)
- [GitHub Git Handbook](https://guides.github.com/introduction/git-handbook/)

### **Environment Setup**
- [Supabase Setup](https://supabase.com/docs)
- [Anthropic Claude API](https://docs.anthropic.com)
- [NextAuth.js](https://next-auth.js.org)

---

## 🎉 You're Ready!

Your platform is ready to deploy!

```bash
# 1. Prepare GitHub
git push origin main

# 2. Deploy to Vercel
# (via Vercel Dashboard)

# 3. Your app is live! 🚀
# https://tender-procure.vercel.app
```

---

## 📝 Summary

| Step | Time | Action |
|------|------|--------|
| 1 | 5 min | Create GitHub repo |
| 2 | 2 min | Push code to GitHub |
| 3 | 5 min | Gather environment variables |
| 4 | 5 min | Connect Vercel to GitHub |
| 5 | 2 min | Add environment variables |
| 6 | 3 min | Deploy to Vercel |
| **Total** | **~20 min** | **App is live!** |

---

**Happy deploying!** 🚀

*Last Updated: 2024*
*Version: 1.0.0*
