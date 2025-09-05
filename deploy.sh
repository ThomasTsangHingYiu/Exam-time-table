#!/bin/bash

# Tutor Center Sales Management - Deployment Script
# This script helps deploy your application to Render.com

echo "🚀 Tutor Center Sales Management - Deployment Helper"
echo "=================================================="

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "📋 Step 1: Initialize Git Repository"
    git init
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

# Check if we have a remote
if ! git remote get-url origin > /dev/null 2>&1; then
    echo ""
    echo "📋 Step 2: Add GitHub Remote"
    echo "Please create a repository on GitHub and run:"
    echo "git remote add origin https://github.com/yourusername/tutor-center-sales.git"
    echo ""
    read -p "Press enter when you've added the remote..."
fi

# Add and commit files
echo ""
echo "📋 Step 3: Commit Files"
git add .
git commit -m "Deploy tutor center sales management system" || echo "✅ Files already committed"

# Push to GitHub
echo ""
echo "📋 Step 4: Push to GitHub"
git push -u origin main || git push origin main
echo "✅ Code pushed to GitHub"

echo ""
echo "🎯 Next Steps - Complete these on Render.com:"
echo "============================================="
echo ""
echo "1. 🗄️  CREATE DATABASE:"
echo "   → Go to https://render.com/dashboard"
echo "   → Click 'New' → 'PostgreSQL'"
echo "   → Name: tutor-center-db"
echo "   → Plan: Free"
echo "   → Copy the 'External Database URL'"
echo ""
echo "2. 🌐 CREATE WEB SERVICE:"
echo "   → Click 'New' → 'Web Service'"
echo "   → Connect your GitHub repository"
echo "   → Runtime: Node"
echo "   → Build Command: npm run build"
echo "   → Start Command: npm start"
echo "   → Plan: Free"
echo ""
echo "3. ⚙️  ADD ENVIRONMENT VARIABLES:"
echo "   → In your web service settings → Environment"
echo "   → Add these variables:"
echo "     DATABASE_URL=your-postgres-external-url"
echo "     NEXTAUTH_URL=https://your-app-name.onrender.com"
echo "     NEXTAUTH_SECRET=$(openssl rand -base64 32)"
echo ""
echo "4. 🗃️  SETUP DATABASE (after first deployment):"
echo "   → In Render web service → Shell tab"
echo "   → Run: npm run db:push"
echo "   → Run: npm run db:seed"
echo ""
echo "🎉 Demo accounts will be created:"
echo "   Manager: manager@demo.com / password123"
echo "   Staff: staff@demo.com / password123"
echo ""
echo "📚 Need help? Check the README.md file for detailed instructions!"
