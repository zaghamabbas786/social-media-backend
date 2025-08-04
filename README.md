# Social Media Management Backend

A comprehensive NestJS backend for managing social media posts across multiple platforms.

## Features

- User authentication and authorization
- Social media account management
- Post creation and scheduling
- Multi-platform publishing
- Analytics and reporting
- File upload and media management
- Queue-based post publishing

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- Redis (for Bull queue)
- AWS S3 (for file uploads)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file in the backend directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/social_media_db"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_EXPIRES_IN="7d"

# Redis Configuration (for Bull queue)
REDIS_HOST="localhost"
REDIS_PORT=6379
REDIS_PASSWORD=""

# AWS Configuration (for file uploads)
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="your-s3-bucket-name"

# Application Configuration
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

3. Set up the database:
```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database (optional)
npm run prisma:seed
```

## Development

```bash
# Start development server
npm run start:dev

# Run tests
npm run test

# Lint code
npm run lint

# Format code
npm run format
```

## API Documentation

Once the server is running, you can access the Swagger documentation at:
`http://localhost:3001/api/docs`

## Project Structure

```
src/
├── auth/                 # Authentication and authorization
├── users/               # User management
├── workspaces/          # Workspace management
├── social-accounts/     # Social media account management
├── posts/              # Post management
├── scheduling/          # Post scheduling and publishing
├── analytics/           # Analytics and reporting
├── media/              # File upload and media management
├── health/             # Health checks
├── database/           # Database configuration
└── common/             # Shared utilities and filters
```

## Dependencies

### Core Dependencies
- `@nestjs/common` - NestJS core framework
- `@nestjs/core` - NestJS core functionality
- `@nestjs/platform-express` - Express platform
- `@nestjs/config` - Configuration management
- `@nestjs/jwt` - JWT authentication
- `@nestjs/passport` - Passport integration
- `@nestjs/swagger` - API documentation
- `@nestjs/terminus` - Health checks
- `@nestjs/throttler` - Rate limiting
- `@nestjs/bull` - Queue management

### Database
- `@prisma/client` - Prisma ORM
- `prisma` - Database toolkit

### Authentication
- `passport` - Authentication middleware
- `passport-jwt` - JWT strategy
- `passport-local` - Local strategy
- `bcryptjs` - Password hashing

### File Upload
- `multer` - File upload middleware
- `aws-sdk` - AWS SDK for S3

### Utilities
- `class-validator` - Validation decorators
- `class-transformer` - Object transformation
- `date-fns` - Date utilities
- `uuid` - UUID generation
- `axios` - HTTP client
- `redis` - Redis client
- `bull` - Queue processing

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Yes | - |
| `JWT_SECRET` | Secret key for JWT tokens | Yes | - |
| `JWT_EXPIRES_IN` | JWT token expiration | No | "7d" |
| `REDIS_HOST` | Redis server host | No | "localhost" |
| `REDIS_PORT` | Redis server port | No | 6379 |
| `REDIS_PASSWORD` | Redis password | No | "" |
| `AWS_ACCESS_KEY_ID` | AWS access key | Yes | - |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key | Yes | - |
| `AWS_REGION` | AWS region | No | "us-east-1" |
| `AWS_S3_BUCKET` | S3 bucket name | Yes | - |
| `PORT` | Server port | No | 3001 |
| `NODE_ENV` | Environment | No | "development" |
| `FRONTEND_URL` | Frontend URL for CORS | No | "http://localhost:3000" | 