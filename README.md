# Tutor Center Sales Management System

A comprehensive web application for managing student exam schedules, staff assignments, and sales processes for tutor centers.

## Features

- **Multi-role Authentication** - Separate login for Staff and Manager roles
- **Student Management** - Track students with school and form grade information
- **Exam Schedule Collection** - Staff can collect and update student exam periods
- **Staff Assignment System** - Managers can assign staff to specific students
- **Calendar Overview** - Visual display of exam period overlaps across schools
- **Sales Process Tracking** - Two-stage sales process with detailed reporting

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Database**: PostgreSQL (cloud-ready)
- **Authentication**: NextAuth.js
- **UI**: Tailwind CSS with Radix UI components
- **ORM**: Prisma

## Quick Start

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set Up Cloud Database & Deployment

#### 🚀 Recommended: Render.com (Free Database + Web Hosting)

**Free Tier Includes:**
- 1GB PostgreSQL database (永久免费)
- 512MB RAM web service 
- 100GB bandwidth/month
- Auto-deployment from GitHub
- Free SSL certificates

**Setup Steps:**

1. **Create Render Account**: Go to [render.com](https://render.com) and sign up with GitHub

2. **Create PostgreSQL Database:**
   - Dashboard → New → PostgreSQL
   - Name: `tutor-center-db`
   - Plan: **Free**
   - Click "Create Database"
   - Copy the **External Database URL**

3. **Deploy Web Application:**
   - Dashboard → New → Web Service
   - Connect your GitHub repository
   - Runtime: **Node**
   - Build Command: `npm run build`
   - Start Command: `npm start`
   - Plan: **Free**

4. **Add Environment Variables** (in Render dashboard):
   ```
   DATABASE_URL=your-postgres-external-url
   NEXTAUTH_URL=https://your-app-name.onrender.com
   NEXTAUTH_SECRET=your-secure-random-string
   ```

#### Alternative Options:
- **Supabase**: [supabase.com](https://supabase.com) (2GB database free)
- **Railway**: [railway.app](https://railway.app) ($5/month, simpler setup)

### 3. Configure Environment Variables

Copy the environment template:
```bash
cp .env.example .env.local
```

Update `.env.local` with your database URL:
```
DATABASE_URL="your-postgres-connection-string"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secure-secret-key"
```

### 4. Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Push database schema
npm run db:push
```

### 5. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000` to access the application.

## Database Setup Script

After setting up your database, you'll need to create initial users. Run this in your database:

```sql
-- Create a manager user
INSERT INTO users (id, email, name, role, password, "createdAt", "updatedAt") 
VALUES ('manager-1', 'manager@tutorcenter.com', 'Manager', 'MANAGER', '$2a$12$hash', NOW(), NOW());

-- Create a staff user
INSERT INTO users (id, email, name, role, password, "createdAt", "updatedAt") 
VALUES ('staff-1', 'staff@tutorcenter.com', 'Staff Member', 'STAFF', '$2a$12$hash', NOW(), NOW());
```

## Deployment

### 🚀 Deploy to Render.com (Free)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/tutor-center-sales.git
   git push -u origin main
   ```

2. **Follow the setup steps above** to create database and web service

3. **Initial Database Setup** (after first deployment):
   ```bash
   # Use Render's shell or run locally with production DATABASE_URL
   npm run db:push
   npm run db:seed
   ```

### Deploy to Vercel + Supabase

1. **Database**: Create Supabase project and get connection string
2. **Web App**: Push to GitHub and connect to [Vercel](https://vercel.com)
3. **Environment Variables**: Add in Vercel dashboard
4. **Deploy**: Automatic on git push

### Deploy to Railway

1. **All-in-one**: Connect GitHub to [Railway](https://railway.app)
2. **Add PostgreSQL**: In Railway dashboard
3. **Environment Variables**: Set in Railway dashboard
4. **Deploy**: Automatic ($5/month)

## Application Structure

- `/src/app` - Next.js App Router pages
- `/src/components` - Reusable UI components
- `/src/lib` - Utility functions and configurations
- `/prisma` - Database schema and migrations

## User Roles

### Staff
- Collect student exam schedules
- Update student contact information
- Fill sales reports for assigned students
- View assigned students list

### Manager
- View all uncontacted students
- Assign staff to students
- Monitor exam schedule overlaps
- Review sales progress and reports
- Access calendar view of exam periods

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
```

## Support

For issues or questions, please contact your system administrator.
