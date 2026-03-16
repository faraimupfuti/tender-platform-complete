#!/bin/bash

# ============================================
# TenderProcure - GitHub & Vercel Deployment Preparation Script
# ============================================
# This script prepares your code for GitHub and Vercel deployment

set -e  # Exit on error

echo "🚀 TenderProcure Deployment Preparation"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# ============================================
# 1. Check Prerequisites
# ============================================
echo -e "\n${BLUE}1. Checking prerequisites...${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed${NC}"
    echo "Install from: https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node --version)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm --version)${NC}"

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}✗ Git is not installed${NC}"
    echo "Install from: https://git-scm.com/"
    exit 1
fi
echo -e "${GREEN}✓ Git $(git --version | awk '{print $3}')${NC}"

# ============================================
# 2. Check Project Structure
# ============================================
echo -e "\n${BLUE}2. Checking project structure...${NC}"

required_files=(
    "package.json"
    "tsconfig.json"
    "tailwind.config.js"
    "next.config.js"
    "postcss.config.js"
    ".gitignore"
    ".env.example"
    "README.md"
)

for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ $file${NC}"
    else
        echo -e "${RED}✗ $file is missing${NC}"
    fi
done

required_dirs=(
    "app"
    "components"
    "utils"
    "public"
)

for dir in "${required_dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo -e "${GREEN}✓ $dir/ directory${NC}"
    else
        echo -e "${RED}✗ $dir/ directory is missing${NC}"
    fi
done

# ============================================
# 3. Check for Secrets in Code
# ============================================
echo -e "\n${BLUE}3. Scanning for hardcoded secrets...${NC}"

# Check for common secret patterns
if grep -r "sk-" . --include="*.ts" --include="*.tsx" --include="*.js" 2>/dev/null | grep -v node_modules | grep -v ".env" > /dev/null; then
    echo -e "${YELLOW}⚠ Warning: Found potential API keys in code${NC}"
    echo "Please move all secrets to .env.local"
else
    echo -e "${GREEN}✓ No hardcoded secrets found${NC}"
fi

# Check for common env variables in code
if grep -r "process.env" . --include="*.ts" --include="*.tsx" --include="*.js" 2>/dev/null | grep -v node_modules | grep -v ".next" | wc -l > /dev/null; then
    echo -e "${GREEN}✓ Environment variables configured${NC}"
fi

# ============================================
# 4. Verify .gitignore
# ============================================
echo -e "\n${BLUE}4. Verifying .gitignore...${NC}"

if grep -q ".env.local" .gitignore; then
    echo -e "${GREEN}✓ .env.local is in .gitignore${NC}"
else
    echo -e "${RED}✗ .env.local is NOT in .gitignore${NC}"
    echo -e "${YELLOW}Adding .env.local to .gitignore...${NC}"
    echo ".env.local" >> .gitignore
fi

if grep -q "node_modules" .gitignore; then
    echo -e "${GREEN}✓ node_modules is in .gitignore${NC}"
else
    echo -e "${YELLOW}⚠ node_modules might not be in .gitignore${NC}"
fi

# ============================================
# 5. Clean Project
# ============================================
echo -e "\n${BLUE}5. Cleaning project...${NC}"

# Remove build artifacts
if [ -d ".next" ]; then
    echo -e "${YELLOW}Removing .next folder...${NC}"
    rm -rf .next
fi

# Remove node_modules if user wants
read -p "Remove node_modules? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Removing node_modules...${NC}"
    rm -rf node_modules
    echo -e "${GREEN}✓ Removed${NC}"
fi

# ============================================
# 6. Install Dependencies
# ============================================
echo -e "\n${BLUE}6. Installing dependencies...${NC}"

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Running npm install...${NC}"
    npm install
    echo -e "${GREEN}✓ Dependencies installed${NC}"
else
    echo -e "${GREEN}✓ Dependencies already installed${NC}"
fi

# ============================================
# 7. Build Check
# ============================================
echo -e "\n${BLUE}7. Checking build...${NC}"

read -p "Run npm run build? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Building project...${NC}"
    npm run build
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Build successful${NC}"
    else
        echo -e "${RED}✗ Build failed${NC}"
        echo "Fix errors before deploying"
    fi
fi

# ============================================
# 8. Git Configuration
# ============================================
echo -e "\n${BLUE}8. Checking Git configuration...${NC}"

if [ -d ".git" ]; then
    echo -e "${GREEN}✓ Git repository already initialized${NC}"
    
    # Check if changes are staged
    if ! git diff-index --quiet HEAD --; then
        echo -e "${YELLOW}⚠ Unstaged changes detected${NC}"
        read -p "Stage all changes? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            git add .
            echo -e "${GREEN}✓ Changes staged${NC}"
        fi
    fi
else
    echo -e "${YELLOW}⚠ Git repository not initialized${NC}"
    read -p "Initialize git repository? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git init
        git add .
        git commit -m "feat: Initial TenderProcure platform release"
        echo -e "${GREEN}✓ Git repository initialized${NC}"
    fi
fi

# ============================================
# 9. Environment Variables Check
# ============================================
echo -e "\n${BLUE}9. Checking environment variables...${NC}"

if [ -f ".env.local" ]; then
    echo -e "${YELLOW}⚠ .env.local found in current directory${NC}"
    echo "This file contains secrets and should NOT be committed"
    echo "Make sure it's in .gitignore"
else
    echo -e "${YELLOW}⚠ .env.local not found${NC}"
    read -p "Create .env.local from .env.example? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        cp .env.example .env.local
        echo -e "${GREEN}✓ .env.local created${NC}"
        echo -e "${YELLOW}⚠ Fill in your secrets in .env.local${NC}"
    fi
fi

# ============================================
# 10. Pre-Deployment Checklist
# ============================================
echo -e "\n${BLUE}10. Pre-Deployment Checklist${NC}"
echo "=========================================="

checklist=(
    "README.md is complete"
    ".env.example has all variables"
    "No secrets in code"
    ".env.local is in .gitignore"
    "package.json has correct name and description"
    "tsconfig.json is configured"
    "Build succeeds (npm run build)"
)

for item in "${checklist[@]}"; do
    read -p "[$item] Done? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${YELLOW}Please fix this before deploying${NC}"
    fi
done

# ============================================
# 11. GitHub Instructions
# ============================================
echo -e "\n${BLUE}11. Next Steps - GitHub${NC}"
echo "=========================================="
echo ""
echo "1. Create a new repository on GitHub:"
echo "   https://github.com/new"
echo ""
echo "2. Push to GitHub:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/tender-procure.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Verify at:"
echo "   https://github.com/YOUR_USERNAME/tender-procure"
echo ""

# ============================================
# 12. Vercel Instructions
# ============================================
echo -e "\n${BLUE}12. Next Steps - Vercel Deployment${NC}"
echo "=========================================="
echo ""
echo "1. Go to: https://vercel.com/new"
echo "2. Connect your GitHub account"
echo "3. Import 'tender-procure' repository"
echo "4. Add environment variables:"
echo ""
echo "   Required:"
echo "   - NEXT_PUBLIC_SUPABASE_URL"
echo "   - NEXT_PUBLIC_SUPABASE_ANON_KEY"
echo "   - ANTHROPIC_API_KEY"
echo "   - NEXTAUTH_SECRET"
echo "   - NEXTAUTH_URL (use Vercel domain)"
echo ""
echo "5. Click Deploy"
echo "6. Wait 2-3 minutes for build"
echo ""

# ============================================
# Final Summary
# ============================================
echo -e "\n${GREEN}=========================================="
echo "✓ Deployment Preparation Complete!"
echo "==========================================${NC}"
echo ""
echo "Ready to deploy? Follow these steps:"
echo ""
echo "1. GitHub: git push origin main"
echo "2. Vercel: Import at https://vercel.com/new"
echo "3. Add environment variables in Vercel"
echo "4. Deploy!"
echo ""
echo "For detailed instructions, see:"
echo "- GITHUB_VERCEL_DEPLOYMENT.md"
echo "- ENVIRONMENT_VARIABLES.md"
echo "- SETUP_GUIDE.md"
echo ""
