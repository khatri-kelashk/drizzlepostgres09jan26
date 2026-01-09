# Drizzle PostgreSQL NestJS Project

A modern NestJS application with Drizzle ORM for PostgreSQL database management.

## Project Overview

This is a full-stack NestJS application that integrates Drizzle ORM for type-safe database operations with PostgreSQL. It includes database migrations, API endpoints, and comprehensive testing setup.

## Tech Stack

- **Framework**: NestJS 11
- **ORM**: Drizzle ORM 0.45
- **Database**: PostgreSQL
- **Language**: TypeScript 5.7
- **Testing**: Jest, Supertest
- **Code Quality**: ESLint, Prettier

## Project Structure

```
src/
├── drizzle/
│   ├── schema/              # Database schemas
│   │   ├── users.schema.ts
│   │   ├── profileInfo.schema.ts
│   │   ├── posts.schema.ts
│   │   └── schema.ts
│   └── drizzle.module.ts    # Drizzle module configuration
├── app.controller.ts        # Main controller
├── app.service.ts           # Main service
├── app.module.ts            # Root module
└── main.ts                  # Application entry point

drizzle/                      # Database migrations
└── meta/                     # Migration metadata
```

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/database_name
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=7d
```

## Database Setup

### Run Migrations

```bash
npx drizzle-kit migrate
```

### Generate Migrations

```bash
npx drizzle-kit generate
```

### Database Schema

The project includes the following tables:

- **users**: User accounts with name, email, and password
- **profileInfo**: User profile information with bio and avatar
- **posts**: Blog posts with title, content, and author reference

## Available Scripts

### Development

```bash
# Start development server
npm run start:dev

# Start with debugging
npm run start:debug
```

### Production

```bash
# Build the project
npm run build

# Run production build
npm run start:prod
```

### Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run e2e tests
npm run test:e2e

# Generate coverage report
npm run test:cov
```

### Code Quality

```bash
# Format code with Prettier
npm run format

# Lint and fix code with ESLint
npm run lint
```

## API Endpoints

### GET /
Returns "Hello World!" message

**Response:**
```json
"Hello World!"
```

## Database Schema

### Users Table
```typescript
{
  id: serial (primary key),
  name: text (not null),
  email: text (not null),
  password: text (not null)
}
```

### Profile Info Table
```typescript
{
  id: serial (primary key),
  metadata: jsonb (nullable),
  userId: integer (foreign key → users.id),
  bio: text (nullable),
  avatarUrl: text (nullable)
}
```

### Posts Table
```typescript
{
  id: serial (primary key),
  title: text (not null),
  content: text (not null),
  metadata: jsonb (nullable),
  authorId: integer (foreign key → users.id)
}
```

## Configuration Files

- **nest-cli.json**: NestJS CLI configuration
- **drizzle.config.ts**: Drizzle ORM configuration
- **tsconfig.json**: TypeScript compiler options
- **eslint.config.mjs**: ESLint configuration with Prettier integration
- **.prettierrc**: Code formatting rules

## Dependencies

### Core
- @nestjs/core
- @nestjs/common
- @nestjs/platform-express
- @nestjs/config

### Database
- drizzle-orm
- pg

### Utilities
- reflect-metadata
- rxjs

## Dev Dependencies

- TypeScript
- Jest
- ts-jest
- Supertest
- drizzle-kit
- ESLint & Prettier

## Code Quality Standards

- **ESLint**: Configured with TypeScript support and Prettier integration
- **Prettier**: Single quotes, trailing commas enabled
- **TypeScript**: Strict null checks, ES2023 target

## License

UNLICENSED

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Configure `.env` file with database credentials
4. Run migrations: `npx drizzle-kit migrate`
5. Start development server: `npm run start:dev`
6. Visit `http://localhost:3000` for the API

## Support

For more information about NestJS, visit [NestJS Documentation](https://docs.nestjs.com)

For Drizzle ORM documentation, visit [Drizzle Documentation](https://orm.drizzle.team)