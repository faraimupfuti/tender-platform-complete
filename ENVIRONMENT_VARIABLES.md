# 🔐 Complete Environment Variables Reference

## 📋 All Available Environment Variables

This document lists EVERY environment variable the platform supports.

---

## 🎯 By Category

### **1. DATABASE & SUPABASE** (Required)

```env
# Supabase Project URL
# Get from: Supabase Dashboard → Settings → Database → Connection string
# Example: https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

# Supabase Anon Key (public, safe for client)
# Get from: Supabase Dashboard → Settings → API → Project API keys → anon public
# Used for: Client-side database access
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Supabase Service Role Key (secret, server-only)
# Get from: Supabase Dashboard → Settings → API → Project API keys → service_role secret
# Used for: Server-side database access, admin operations
# ⚠️ KEEP PRIVATE - Never expose to client
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Direct PostgreSQL Connection (Optional, if not using Supabase)
# Format: postgresql://user:password@host:port/database
# Used for: Direct database connection string
DATABASE_URL=postgresql://user:password@db.example.com:5432/tender_procure
```

---

### **2. AI & ANTHROPIC** (Required for AI features)

```env
# Anthropic Claude API Key
# Get from: console.anthropic.com → API Keys → Create Key
# Used for: Contract analysis, vendor matching, AI insights
# Cost: Pay-as-you-go, ~$0.003 per 1K tokens
# ⚠️ KEEP PRIVATE - Never expose publicly
ANTHROPIC_API_KEY=sk-ant-v0-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

### **3. AUTHENTICATION** (Required)

```env
# NextAuth.js Secret Key (for session encryption)
# Generate with: openssl rand -base64 32
# Used for: Encrypting session tokens, CSRF protection
# MUST be at least 32 characters
NEXTAUTH_SECRET=abcdefghijklmnopqrstuvwxyz1234567890

# NextAuth.js URL (callback URL for OAuth)
# For local development: http://localhost:3000
# For production: https://yourdomain.com
# ⚠️ MUST be HTTPS in production
NEXTAUTH_URL=https://tender-procure.vercel.app

# NodeEnvironment setting for NextAuth behavior
# Options: development, production
# Development: More verbose logging, less strict
# Production: Strict security, less logging
NEXTAUTH_PROVIDERS_DEBUG=false
```

---

### **4. EMAIL & NOTIFICATIONS** (Optional)

```env
# SMTP Server Configuration (for sending emails)
# Get from: Gmail, Mailgun, SendGrid, etc.

# Email server host
# Examples: smtp.gmail.com, smtp.mailgun.org, smtp.sendgrid.net
SMTP_HOST=smtp.gmail.com

# Email server port
# Standard: 587 (TLS), 465 (SSL), 25 (unencrypted)
SMTP_PORT=587

# Email account username/address
# Example: noreply@tenderprocure.com
SMTP_USER=your-email@gmail.com

# Email account password or app password
# For Gmail: Use "App Password" (not regular password)
# Generate: myaccount.google.com → Security → App passwords
SMTP_PASSWORD=xxxx xxxx xxxx xxxx

# From email address for notifications
# Example: noreply@tenderprocure.com
SMTP_FROM=noreply@tenderprocure.com

# Email service provider (informational)
EMAIL_PROVIDER=gmail

# Enable/disable email notifications
EMAIL_ENABLED=true
```

---

### **5. PAYMENTS** (Optional - Stripe)

```env
# Stripe Publishable Key (public, safe for client)
# Get from: dashboard.stripe.com → Developers → API keys
# Used for: Client-side payment processing
# ⚠️ Safe to expose in frontend code
STRIPE_PUBLIC_KEY=pk_test_51234567890abcdefghijklmnop

# Stripe Secret Key (private, server-only)
# Get from: dashboard.stripe.com → Developers → API keys
# Used for: Server-side payment processing
# ⚠️ KEEP PRIVATE - Never expose to client
STRIPE_SECRET_KEY=sk_test_51234567890abcdefghijklmnop

# Stripe Webhook Secret (for webhooks)
# Get from: dashboard.stripe.com → Developers → Webhooks
# Used for: Validating webhook signatures from Stripe
# ⚠️ KEEP PRIVATE
STRIPE_WEBHOOK_SECRET=whsec_1234567890abcdefghijklmnop

# Webhook endpoint URL
# Example: https://yourdomain.com/api/webhooks/stripe
STRIPE_WEBHOOK_URL=https://tender-procure.vercel.app/api/webhooks/stripe

# Enable/disable Stripe integration
STRIPE_ENABLED=false
```

---

### **6. FILE STORAGE** (Optional - AWS S3)

```env
# AWS Access Key ID
# Get from: AWS Console → IAM → Users → Security credentials
# Used for: Authenticating with AWS services
# ⚠️ KEEP PRIVATE
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE

# AWS Secret Access Key
# Get from: AWS Console → IAM → Users → Security credentials
# Used for: Authenticating with AWS services
# ⚠️ KEEP PRIVATE - Show only once, save securely
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

# AWS Region where S3 bucket is located
# Options: us-east-1, us-west-2, eu-west-1, etc.
# Get from: AWS Console → S3 → Bucket settings
AWS_REGION=us-east-1

# AWS S3 Bucket Name for file uploads
# Example: tender-procure-documents
# Must be globally unique
AWS_S3_BUCKET=tender-procure-documents

# S3 Bucket path prefix for uploads
# Example: /uploads or /documents
AWS_S3_PREFIX=/documents

# Enable/disable AWS S3 integration
AWS_ENABLED=false
```

---

### **7. ANALYTICS & MONITORING** (Optional)

```env
# Google Analytics Tracking ID
# Get from: Google Analytics → Property Settings → Tracking ID
# Format: G-XXXXXXXXXX (GA4) or UA-XXXXXXXXX (Universal Analytics)
# Used for: Tracking user behavior, events
NEXT_PUBLIC_GTAG_ID=G-ABCDEFGHIJ

# Sentry Project ID (for error tracking)
# Get from: sentry.io → Projects → [Project] → Client Keys → DSN
# Used for: Automatic error reporting and monitoring
SENTRY_DSN=https://xxxxxxxxxxxxx@sentry.io/1234567890

# Sentry Auth Token (for source map uploads)
# Get from: sentry.io → Account → API tokens
SENTRY_AUTH_TOKEN=sntrysxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Sentry Environment (for grouping errors)
# Options: development, staging, production
SENTRY_ENVIRONMENT=production

# Enable/disable analytics
ANALYTICS_ENABLED=true

# Enable/disable error tracking
SENTRY_ENABLED=true
```

---

### **8. API CONFIGURATION** (Recommended)

```env
# Base URL for API calls
# For client-side code
# Local: http://localhost:3000/api
# Production: https://yourdomain.com/api
NEXT_PUBLIC_API_URL=https://tender-procure.vercel.app/api

# API Rate Limit (requests per minute)
# Default: 100
# Adjust based on your needs
API_RATE_LIMIT=100

# API Timeout (in milliseconds)
# Default: 30000 (30 seconds)
API_TIMEOUT=30000

# Enable/disable API logging
API_LOGGING=false
```

---

### **9. SEARCH & INDEXING** (Optional - Algolia)

```env
# Algolia Application ID
# Get from: dashboard.algolia.com → Settings → API keys
# Used for: Full-text search indexing
ALGOLIA_APP_ID=ABCDEFGHIJ

# Algolia Search API Key (public)
# Get from: dashboard.algolia.com → Settings → API keys
# ⚠️ Safe to expose in frontend
NEXT_PUBLIC_ALGOLIA_SEARCH_KEY=abcdefghijklmnopqrstuvwxyz1234567890

# Algolia Admin API Key (private)
# Get from: dashboard.algolia.com → Settings → API keys
# ⚠️ KEEP PRIVATE - Never expose to client
ALGOLIA_ADMIN_KEY=abcdefghijklmnopqrstuvwxyz1234567890

# Algolia Index Name
ALGOLIA_INDEX_NAME=tenders_production
```

---

### **10. ENVIRONMENT & LOGGING** (Recommended)

```env
# Node.js Environment
# Options: development, production, test
# Controls: Console logging, minification, error handling
NODE_ENV=production

# Application Environment (custom)
# Options: development, staging, production
# Used for: Feature flags, API behavior
NEXT_PUBLIC_APP_ENV=production

# Enable Debug Mode
# Options: true, false
# Enables: Verbose logging, source maps, debugging info
DEBUG_MODE=false

# Log Level
# Options: error, warn, info, debug, trace
# Controls what gets logged
LOG_LEVEL=info

# Enable Performance Monitoring
ENABLE_PERFORMANCE_MONITORING=true
```

---

### **11. SECURITY** (Optional)

```env
# Enable CORS (Cross-Origin Resource Sharing)
# Options: true, false
CORS_ENABLED=true

# Allowed Origins (comma-separated)
# Example: http://localhost:3000,https://yourdomain.com
CORS_ORIGINS=https://tender-procure.vercel.app

# Enable CSRF Protection
CSRF_PROTECTION_ENABLED=true

# Enable Rate Limiting
RATE_LIMITING_ENABLED=true

# Session Timeout (in minutes)
SESSION_TIMEOUT=1440

# Enable Password Reset
PASSWORD_RESET_ENABLED=true

# Password Reset Token Expiry (in hours)
PASSWORD_RESET_EXPIRY=24
```

---

### **12. SOCIAL LOGIN** (Optional)

```env
# Google OAuth
NEXT_PUBLIC_GOOGLE_CLIENT_ID=abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxxxxxxx

# GitHub OAuth
NEXT_PUBLIC_GITHUB_ID=Iv1.xxxxxxxxxxxxx
GITHUB_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Facebook OAuth
NEXT_PUBLIC_FACEBOOK_APP_ID=1234567890123456
FACEBOOK_APP_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# LinkedIn OAuth
NEXT_PUBLIC_LINKEDIN_CLIENT_ID=xxxxxxxxxxxxx
LINKEDIN_CLIENT_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

### **13. FEATURE FLAGS** (Optional)

```env
# Enable/disable features for A/B testing

# AI Features
ENABLE_AI_ANALYSIS=true

# Blockchain Verification
ENABLE_BLOCKCHAIN=false

# Payment Processing
ENABLE_PAYMENTS=false

# Email Notifications
ENABLE_EMAIL_NOTIFICATIONS=true

# Real-time Updates
ENABLE_REALTIME=true

# Advanced Analytics
ENABLE_ADVANCED_ANALYTICS=true

# Multi-language Support
ENABLE_MULTI_LANGUAGE=true
```

---

## 🔑 Quick Setup Table

| Variable | Required | Where to Get | Example |
|----------|----------|--------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ YES | Supabase Dashboard | `https://abc.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ YES | Supabase Settings | `eyJhbG...` |
| `ANTHROPIC_API_KEY` | ✅ YES | console.anthropic.com | `sk-ant-...` |
| `NEXTAUTH_SECRET` | ✅ YES | Generate: `openssl rand -base64 32` | Auto-gen |
| `NEXTAUTH_URL` | ✅ YES | Your domain | `https://app.vercel.app` |
| `SMTP_HOST` | ❌ NO | Email provider | `smtp.gmail.com` |
| `STRIPE_PUBLIC_KEY` | ❌ NO | Stripe Dashboard | `pk_test_...` |
| `AWS_ACCESS_KEY_ID` | ❌ NO | AWS IAM | `AKIA...` |
| `NEXT_PUBLIC_GTAG_ID` | ❌ NO | Google Analytics | `G-XXXXX` |
| `DATABASE_URL` | ❌ NO | PostgreSQL | `postgresql://...` |

---

## 🚀 Minimal Viable Setup

To get the platform running with minimal setup:

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
ANTHROPIC_API_KEY=sk-ant-your-key
NEXTAUTH_SECRET=generated-secret
NEXTAUTH_URL=https://yourdomain.vercel.app

# Optional but recommended
NODE_ENV=production
NEXT_PUBLIC_APP_ENV=production
```

---

## 🔐 Security Checklist

### **Never**
- ❌ Commit `.env.local` to Git
- ❌ Share API keys in chat/email
- ❌ Use test keys in production
- ❌ Hardcode secrets in code
- ❌ Log sensitive values

### **Always**
- ✅ Use `.gitignore` for `.env` files
- ✅ Rotate keys regularly
- ✅ Use different keys per environment
- ✅ Store secrets in `.env.local` (development)
- ✅ Use Vercel Environment Variables (production)

---

## 🛠️ Setting Environment Variables

### **Local Development** (`.env.local`)

```bash
# Create file
touch .env.local

# Add variables
cat >> .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
ANTHROPIC_API_KEY=...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
EOF

# Verify it loads
npm run dev
```

### **Vercel Production** (Web UI)

1. Go to **Vercel Dashboard**
2. Select your **project**
3. Go to **Settings → Environment Variables**
4. Add each variable:
   - **Name**: Variable name (exact case)
   - **Value**: Secret value
   - **Environment**: Select `Production`, `Preview`, or `Development`
5. Click **Save**
6. **Redeploy** for changes to take effect

### **GitHub Actions** (Secrets)

1. Go to **GitHub Repository**
2. Go to **Settings → Secrets and variables → Actions**
3. Click **New repository secret**
4. Add each variable
5. Use in workflow: `${{ secrets.VARIABLE_NAME }}`

---

## 🔄 Updating Variables

### **For Local Changes**
```bash
# Edit .env.local
nano .env.local

# Restart dev server
npm run dev
```

### **For Vercel Production**
```bash
# Update in Vercel Dashboard
# Settings → Environment Variables → Edit

# Then redeploy
git push origin main
# OR manually redeploy in Vercel Dashboard
```

---

## ❌ Common Mistakes

### **Mistake 1: Missing NEXT_PUBLIC_ prefix**
```env
# ❌ WRONG - Client can't access
SUPABASE_URL=...

# ✅ CORRECT - Client can access
NEXT_PUBLIC_SUPABASE_URL=...
```

### **Mistake 2: Wrong NEXTAUTH_URL**
```env
# ❌ WRONG - Missing protocol
NEXTAUTH_URL=yourdomain.com

# ✅ CORRECT - With protocol
NEXTAUTH_URL=https://yourdomain.com
```

### **Mistake 3: Expired API Key**
```env
# ❌ WRONG - Old expired key
ANTHROPIC_API_KEY=sk-ant-old-key...

# ✅ CORRECT - Fresh valid key
ANTHROPIC_API_KEY=sk-ant-new-key...
```

### **Mistake 4: Wrong SMTP Port**
```env
# ❌ WRONG - Gmail doesn't use 25
SMTP_PORT=25

# ✅ CORRECT - Gmail uses 587 or 465
SMTP_PORT=587
```

---

## 🎯 Example Complete .env.local

```env
# Database
NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# AI
ANTHROPIC_API_KEY=sk-ant-v0-abcdefghijklmnopqrstuvwxyz

# Auth
NEXTAUTH_SECRET=abcdefghijklmnopqrstuvwxyz1234567890
NEXTAUTH_URL=http://localhost:3000

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@tenderprocure.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx
SMTP_FROM=noreply@tenderprocure.com

# Environment
NODE_ENV=development
NEXT_PUBLIC_APP_ENV=development
DEBUG_MODE=false
```

---

## 📚 Additional Resources

- [Supabase Environment Variables](https://supabase.com/docs)
- [Anthropic API Keys](https://docs.anthropic.com)
- [NextAuth.js Configuration](https://next-auth.js.org/configuration)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

---

**Last Updated**: 2024
**Version**: 1.0.0
