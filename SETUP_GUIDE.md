# TenderProcure - Complete Setup Guide

## 📋 Table of Contents
1. [Quick Start (5 minutes)](#quick-start)
2. [Local Development Setup](#local-development)
3. [Database Setup](#database-setup)
4. [API Configuration](#api-configuration)
5. [Deployment to Vercel](#deployment)
6. [Features Overview](#features-overview)
7. [Troubleshooting](#troubleshooting)

---

## ⚡ Quick Start (5 minutes)

### 1. Clone and Install
```bash
# Clone the repository
git clone https://github.com/yourusername/tender-procure.git
cd tender-procure

# Install dependencies
npm install
```

### 2. Create Environment File
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` - Your platform is running! 🎉

---

## 🛠️ Local Development Setup

### Prerequisites
- **Node.js**: 18.17 or later
- **npm**: 9.x or yarn/pnpm
- **Git**: For version control
- **Code Editor**: VS Code recommended

### Installation Steps

1. **Install Node.js**
   - Download from [nodejs.org](https://nodejs.org)
   - Verify installation: `node --version && npm --version`

2. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/tender-procure.git
   cd tender-procure
   ```

3. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   # Server runs on http://localhost:3000
   ```

5. **Start Building!**
   - Pages are in `app/` directory
   - Components are in `components/` directory
   - Styles use Tailwind CSS in `app/globals.css`

---

## 💾 Database Setup

### Option 1: Supabase (Recommended)

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Click "Start Your Project"
   - Create a new project

2. **Get Connection Details**
   - In Supabase dashboard, go to "Settings" → "Database"
   - Copy your project URL and API keys
   - Add to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
   ```

3. **Create Tables**
   ```sql
   -- Run in Supabase SQL Editor
   
   CREATE TABLE organizations (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     name VARCHAR(255) UNIQUE NOT NULL,
     industry VARCHAR(100),
     country VARCHAR(100),
     website VARCHAR(255),
     created_at TIMESTAMP DEFAULT NOW()
   );

   CREATE TABLE users (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     name VARCHAR(255),
     email VARCHAR(255) UNIQUE NOT NULL,
     password_hash VARCHAR(255),
     organization_id UUID REFERENCES organizations(id),
     user_type VARCHAR(50), -- 'buyer' or 'vendor'
     avatar_url VARCHAR(255),
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   CREATE TABLE tenders (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     title VARCHAR(500) NOT NULL,
     description TEXT,
     organization_id UUID REFERENCES organizations(id) NOT NULL,
     budget_min DECIMAL(12, 2),
     budget_max DECIMAL(12, 2),
     deadline TIMESTAMP NOT NULL,
     category VARCHAR(100),
     status VARCHAR(50), -- 'draft', 'active', 'closed', 'awarded'
     location VARCHAR(100),
     requirements TEXT,
     created_by UUID REFERENCES users(id),
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   CREATE TABLE bids (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     tender_id UUID REFERENCES tenders(id) NOT NULL,
     vendor_id UUID REFERENCES users(id) NOT NULL,
     amount DECIMAL(12, 2) NOT NULL,
     proposal TEXT,
     status VARCHAR(50), -- 'draft', 'submitted', 'under_review', 'accepted', 'rejected'
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   CREATE TABLE vendor_ratings (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     vendor_id UUID REFERENCES users(id) NOT NULL,
     rating DECIMAL(3, 2),
     review TEXT,
     created_by UUID REFERENCES users(id),
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

### Option 2: PostgreSQL Local

1. **Install PostgreSQL**
   - Download from [postgresql.org](https://www.postgresql.org)
   - Create a new database: `createdb tender_procure`

2. **Connection String**
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/tender_procure
   ```

3. **Run SQL Commands**
   - Use pgAdmin or `psql` to run the tables above

---

## 🔑 API Configuration

### Anthropic API (for AI Features)

1. **Get API Key**
   - Visit [console.anthropic.com](https://console.anthropic.com)
   - Create an account or login
   - Go to "API keys" → "Create API key"
   - Copy your key

2. **Add to Environment**
   ```env
   ANTHROPIC_API_KEY=sk-ant-...
   ```

3. **Use in Code**
   ```typescript
   import Anthropic from "@anthropic-ai/sdk";

   const client = new Anthropic({
     apiKey: process.env.ANTHROPIC_API_KEY,
   });

   // Use for contract analysis, document processing, etc.
   ```

### Authentication Setup

1. **NextAuth Configuration**
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=use-`openssl rand -base64 32` to generate
   ```

2. **Generate Secret**
   ```bash
   openssl rand -base64 32
   # Copy output to NEXTAUTH_SECRET
   ```

---

## 🚀 Deployment to Vercel

### Step 1: Prepare Repository

```bash
# Make sure all changes are committed
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### Step 2: Connect to Vercel

1. Visit [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Click "Import"

### Step 3: Configure Environment Variables

In Vercel project settings, add:

```
NEXT_PUBLIC_SUPABASE_URL = your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_key
ANTHROPIC_API_KEY = your_anthropic_key
NEXTAUTH_SECRET = your_nextauth_secret
NEXTAUTH_URL = https://your-domain.vercel.app
DATABASE_URL = your_postgres_url
```

### Step 4: Deploy

1. Click "Deploy"
2. Wait for build to complete (usually 2-3 minutes)
3. Your app is live! 🎉

### Custom Domain

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

---

## 🌟 Features Overview

### Dashboard (Private - Requires Login)
- **URL**: `/platform`
- Active tenders overview
- KPI metrics
- Real-time charts and analytics
- Active tenders table
- Quick actions

### Tenders Marketplace
- **URL**: `/tenders`
- Browse all active tenders
- Advanced filtering by category, budget, deadline
- Search functionality
- Bid on tenders

### AI-Powered Analysis
- **URL**: `/analytics`
- Upload documents for AI analysis
- Contract risk assessment
- Compliance checking
- Smart vendor matching recommendations

### Documentation
- **URL**: `/docs`
- Feature overview
- Integration guides
- Security information

---

## 🐛 Troubleshooting

### Issue: npm install fails
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue: Port 3000 already in use
**Solution**:
```bash
npm run dev -- -p 3001
# Or kill the process using port 3000
```

### Issue: Supabase connection error
**Solution**:
- Check `.env.local` has correct credentials
- Verify Supabase project is active
- Test connection string in SQL editor

### Issue: Build fails on Vercel
**Solution**:
- Check all environment variables are set
- Verify database is accessible from Vercel
- Check build logs in Vercel dashboard
- Make sure Node.js version is 18+

### Issue: Components not styling correctly
**Solution**:
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`
- Restart dev server: `npm run dev`

---

## 📚 Project Structure Explained

```
tender-procure/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── platform/          # Dashboard pages
│   ├── tenders/           # Tenders marketplace
│   ├── analytics/         # AI analysis
│   └── docs/              # Documentation
│
├── components/            # Reusable components
│   └── layout/            # Layout components (Nav, Footer)
│
├── public/                # Static files
│   └── favicon.ico
│
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind config
├── next.config.js         # Next.js config
├── .env.local             # Environment variables (local)
└── README.md              # Documentation
```

---

## 📞 Getting Help

- **Documentation**: Check `/docs` route in the app
- **GitHub Issues**: Create an issue on the repository
- **Email Support**: support@tenderprocure.com
- **Community Forum**: Visit our discussion board

---

## 🎓 Next Steps

1. **Customize the platform**
   - Update colors in `tailwind.config.js`
   - Modify brand in components
   - Add your company info

2. **Integrate APIs**
   - Connect Stripe for payments
   - Set up email notifications
   - Add analytics

3. **Deploy to production**
   - Set up custom domain
   - Enable security features
   - Configure monitoring

4. **Scale your platform**
   - Add more features
   - Optimize performance
   - Expand to new markets

---

**Happy building! 🚀**
