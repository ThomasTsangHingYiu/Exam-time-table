#!/bin/bash

# Production Database Setup Script
# Run this after deploying to production

echo "🗄️  Setting up production database..."
echo "====================================="

# Generate Prisma client
echo "📦 Generating Prisma client..."
npx prisma generate

# Push database schema
echo "🔄 Pushing database schema..."
npx prisma db push --accept-data-loss

# Seed database with initial data
echo "🌱 Seeding database..."
npm run db:seed

echo ""
echo "✅ Database setup complete!"
echo ""
echo "🎉 Demo accounts created:"
echo "   Manager: manager@demo.com / password123"
echo "   Staff: staff@demo.com / password123"
echo ""
echo "🚀 Your tutor center sales system is ready!"
