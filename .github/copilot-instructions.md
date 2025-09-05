<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Tutor Center Sales Management System

This is a Next.js application for managing student exam schedules and sales processes in a tutor center.

## Tech Stack
- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with credentials provider
- **UI Components**: Radix UI primitives

## Key Features
- Multi-role authentication (Staff/Manager)
- Student management with school and form grade tracking
- Exam schedule collection and calendar views
- Staff assignment system
- Sales process tracking and reporting

## Database Models
- **User**: Staff and Manager accounts with role-based access
- **School**: Educational institutions
- **Student**: Student records with contact info and exam schedules
- **StudentAssignment**: Staff-to-student assignments
- **SalesReport**: Sales process tracking for each student

## Development Guidelines
- Use TypeScript for all components and API routes
- Follow NextAuth.js patterns for authentication
- Use Prisma for database operations
- Implement proper error handling and loading states
- Use Tailwind CSS for styling with consistent design patterns
- Create reusable UI components following Radix UI patterns
