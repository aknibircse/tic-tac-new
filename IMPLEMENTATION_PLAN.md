# Tic-Tac-Toe Application Enhancement Plan

This document outlines the implementation plan for enhancing the Tic-tac-toe application with authentication, MongoDB integration, a beautiful landing page, and proper environment variable management.

## Table of Contents
1. [Required Packages](#required-packages)
2. [File Structure Changes](#file-structure-changes)
3. [Database Schema Design](#database-schema-design)
4. [Authentication Flow](#authentication-flow)
5. [Environment Variables](#environment-variables)
6. [API Routes](#api-routes)
7. [UI Components](#ui-components)
8. [Implementation Steps](#implementation-steps)
9. [Testing Strategy](#testing-strategy)
10. [Deployment Considerations](#deployment-considerations)

## Required Packages

### Authentication & User Management
- `next-auth`: Comprehensive authentication solution for Next.js
- `bcryptjs`: For password hashing
- `nodemailer`: For sending verification emails
- `jsonwebtoken`: For generating and verifying tokens

### Database
- `mongoose`: ODM for MongoDB
- `mongodb`: MongoDB driver (dependency of mongoose)

### Email
- `nodemailer`: For SMTP email functionality
- `handlebars` or `mjml`: For email templates (optional)

### Form Handling & Validation
- `react-hook-form`: For form state management
- `zod`: For schema validation
- `@hookform/resolvers`: Connect zod with react-hook-form

### UI Enhancements
- Already have: `tailwindcss`, `@shadcn/ui`
- `framer-motion`: For animations
- `react-icons`: For additional icons

### Environment & Configuration
- `dotenv`: For loading environment variables locally

## File Structure Changes

```
tic-tac-toe/
├── src/
│   ├── app/                           # App router
│   │   ├── api/                       # API routes
│   │   │   ├── auth/                  # Auth API routes
│   │   │   │   ├── [...nextauth]/     # NextAuth configuration
│   │   │   │   ├── register/          # Registration endpoint
│   │   │   │   ├── verify-email/      # Email verification endpoint
│   │   │   │   └── reset-password/    # Password reset endpoint
│   │   │   └── user/                  # User-related API endpoints
│   │   ├── auth/                      # Auth-related pages
│   │   │   ├── signin/                # Sign-in page
│   │   │   ├── signup/                # Sign-up page
│   │   │   ├── verify/                # Email verification page
│   │   │   └── reset-password/        # Password reset page
│   │   ├── dashboard/                 # User dashboard
│   │   │   ├── profile/               # User profile page
│   │   │   └── games/                 # Game history & stats
│   │   ├── game/                      # Actual game page
│   │   └── (marketing)/               # Group for public pages
│   │       ├── page.tsx               # Landing page
│   │       └── about/                 # About page
│   ├── components/                    # React components
│   │   ├── auth/                      # Auth components
│   │   ├── dashboard/                 # Dashboard components
│   │   ├── game/                      # Game components
│   │   ├── landing/                   # Landing page components
│   │   ├── layout/                    # Layout components
│   │   └── ui/                        # UI components (shadcn)
│   ├── lib/                           # Utility functions
│   │   ├── auth.ts                    # Auth helpers
│   │   ├── db/                        # Database related
│   │   │   ├── models/                # Mongoose models
│   │   │   └── connect.ts             # DB connection
│   │   ├── email/                     # Email utilities
│   │   │   ├── templates/             # Email templates
│   │   │   └── send-email.ts          # Email sending function
│   │   └── utils.ts                   # Utility functions
│   ├── middleware.ts                  # Next.js middleware for auth
│   └── types/                         # TypeScript type definitions
├── .env                               # Environment variables
├── .env.example                       # Example environment variables
└── email-templates/                   # Email template source files
```

## Database Schema Design

### User Collection
```typescript
interface User {
  _id: ObjectId;
  email: string;
  name: string;
  hashedPassword: string;
  isVerified: boolean;
  verificationToken?: string;
  verificationTokenExpiry?: Date;
  resetPasswordToken?: string;
  resetPasswordTokenExpiry?: Date;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Game Collection
```typescript
interface Game {
  _id: ObjectId;
  playerX: {
    userId: ObjectId | null; // null for guest
    name: string;
  };
  playerO: {
    userId: ObjectId | null; // null for guest
    name: string;
  };
  moves: {
    position: number;
    player: 'X' | 'O';
    timestamp: Date;
  }[];
  winner: 'X' | 'O' | 'DRAW' | null;
  startedAt: Date;
  endedAt: Date | null;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
}
```

### User Stats Collection
```typescript
interface UserStats {
  _id: ObjectId;
  userId: ObjectId;
  gamesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  updatedAt: Date;
}
```

## Authentication Flow

### Sign-up Flow
1. User enters email, name, password on sign-up page
2. Client validates input (Zod)
3. Client sends data to `/api/auth/register` endpoint
4. Server validates input, checks if email exists
5. If email doesn't exist:
   - Hash password
   - Generate verification token (JWT)
   - Create user in database (unverified)
   - Send verification email with OTP
6. Return success/error response
7. Redirect user to verification page

### Email Verification Flow
1. User receives email with OTP code
2. User enters OTP on verification page
3. Client sends OTP to `/api/auth/verify-email` endpoint
4. Server validates OTP against stored token
5. If valid:
   - Mark user as verified
   - Remove verification token
   - Create user stats record
6. Redirect to sign-in page with success message

### Sign-in Flow
1. User enters email and password
2. NextAuth handles authentication
3. If credentials are valid and user is verified:
   - Create session
   - Redirect to dashboard
4. If user is not verified:
   - Show error message with option to resend verification email

### Password Reset Flow
1. User requests password reset (forgot password)
2. Server generates reset token and sends email
3. User clicks link in email, enters new password
4. Server verifies token and updates password

### Profile Management
1. User can view/edit profile information
2. Change password functionality
3. View game history and statistics

## Environment Variables

Create a `.env` file with the following variables:

```
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tictactoe

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# Email (SMTP)
EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@example.com
EMAIL_SERVER_PASSWORD=your-password
EMAIL_FROM=noreply@yourdomain.com

# Vercel Analytics (Already set up)
# VERCEL_ANALYTICS_ID=

# Optional for production
# NODE_ENV=production
```

## API Routes

### Authentication Routes
- `POST /api/auth/register`: Register a new user
- `POST /api/auth/verify-email`: Verify email with OTP
- `POST /api/auth/resend-verification`: Resend verification email
- `POST /api/auth/forgot-password`: Initiate password reset
- `POST /api/auth/reset-password`: Complete password reset
- `GET/POST /api/auth/[...nextauth]`: NextAuth endpoints

### User Routes
- `GET /api/user/profile`: Get user profile
- `PUT /api/user/profile`: Update user profile
- `PUT /api/user/password`: Change password

### Game Routes
- `POST /api/games`: Create a new game
- `GET /api/games`: Get user's games
- `GET /api/games/:id`: Get specific game
- `PUT /api/games/:id`: Update game (moves)
- `GET /api/stats`: Get user statistics

## UI Components

### Authentication Components
- `SignInForm`: Email and password form
- `SignUpForm`: Registration form
- `VerificationForm`: OTP entry form
- `PasswordResetForm`: Reset password form

### Layout Components
- `Navbar`: Navigation with auth state awareness
- `Footer`: Site footer
- `AuthLayout`: Layout for auth pages
- `DashboardLayout`: Layout for logged-in users

### Landing Page Components
- `Hero`: Main landing section with CTA
- `Features`: Game features
- `HowToPlay`: Game instructions
- `Testimonials`: User testimonials
- `FAQ`: Frequently asked questions
- `CTASection`: Call to action

### Dashboard Components
- `ProfileCard`: User profile information
- `StatsCard`: Game statistics
- `GameHistoryTable`: Past games

### Game Enhancement
- `PlayerInfo`: Show user info during game
- `GameStats`: Display statistics during game
- `SaveGameButton`: Save game progress

## Implementation Steps

### Phase 1: Setup and Environment
1. Install required packages
2. Set up environment variables
3. Create MongoDB connection
4. Define database schemas
5. Configure NextAuth

### Phase 2: Authentication System
1. Implement user registration
2. Set up email verification system
3. Create sign-in functionality
4. Implement password reset flow
5. Add protected routes with middleware

### Phase 3: User Profile and Dashboard
1. Create profile page
2. Implement profile editing
3. Build user statistics view
4. Create game history view

### Phase 4: Landing Page and UI Enhancement
1. Design and implement landing page
2. Create marketing components
3. Improve overall UI/UX
4. Add animations and transitions

### Phase 5: Game Enhancement
1. Connect game to user accounts
2. Add saving game state
3. Implement multiplayer functionality (optional)
4. Add game statistics tracking

### Phase 6: Testing and Deployment
1. Test all flows and fix issues
2. Update environment variables in Vercel
3. Deploy to production

## Testing Strategy

1. Component Testing: Test UI components in isolation
2. Integration Testing: Test API routes and database interactions
3. E2E Testing: Test full user flows
4. Security Testing: Test authentication and authorization

## Deployment Considerations

1. Set up MongoDB Atlas for production
2. Configure environment variables in Vercel
3. Set up proper email service for production
4. Enable rate limiting for authentication endpoints
5. Set up monitoring for performance and errors

---

This implementation plan provides a comprehensive roadmap for enhancing the Tic-tac-toe application with authentication, MongoDB integration, and improved user experience. Each phase builds upon the previous one, allowing for incremental development and testing.

