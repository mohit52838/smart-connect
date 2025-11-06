# SmartConnect - Digital Upliftment Platform

## Overview

SmartConnect is a government digital literacy and empowerment platform designed to help less-digitally-literate citizens in Maharashtra, India. The platform provides free tutorials on digital skills, UPI/financial safety, government scheme information, job opportunities, and volunteer coordination. It features bilingual support (English and Marathi) and aims to bridge the digital divide through accessible education and resources.

The application is built as a full-stack web application with a React-based frontend and Node.js/Express backend, designed with government service aesthetics combined with modern web standards for trust and accessibility.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript for type safety
- Wouter for lightweight client-side routing
- Component-based architecture with reusable UI components

**Styling & Design System**
- Tailwind CSS for utility-first styling with custom configuration
- shadcn/ui component library (Radix UI primitives) for accessible, pre-built components
- Custom design guidelines following government trust aesthetics (inspired by DigitalIndia, Stripe, Notion, Linear)
- Responsive design with mobile-first approach
- Dark mode support via CSS variables

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management
- Local React state for UI interactions
- Custom LanguageContext for bilingual support (English/Marathi)

**UI Component Structure**
- Atomic design pattern with reusable components (FeatureCard, StoryCard, SchemeCard, TutorialCard, etc.)
- Shared layout components (Navbar, Footer, PageHeader)
- Form components with validation

### Backend Architecture

**Server Framework**
- Express.js REST API server
- TypeScript for type safety across the stack
- Vite middleware for development hot-reloading

**API Design**
- RESTful endpoints under `/api/*` namespace
- JSON request/response format
- Schema validation using Zod and drizzle-zod

**Data Layer**
- In-memory storage implementation (MemStorage) for development
- Interface-based storage abstraction (IStorage) allowing easy swap to database
- Drizzle ORM configured for PostgreSQL migration path
- Initial data seeding for success stories

**Key API Endpoints**
- `POST/GET /api/contacts` - Contact form submissions
- `POST/GET /api/stories` - Success stories management
- `POST/GET /api/volunteers` - Volunteer applications

### Database Schema

**Designed for PostgreSQL (via Drizzle ORM)**

Three main tables:
1. **contacts** - Contact form submissions with volunteer type tracking
2. **stories** - Success stories with categorization and impact metrics
3. **volunteers** - Volunteer applications with skills and availability

All tables include:
- UUID primary keys
- Timestamp tracking (createdAt)
- Text fields for narrative content
- Category/classification fields

### External Dependencies

**Core Technologies**
- @neondatabase/serverless - PostgreSQL database driver (configured but not yet implemented)
- drizzle-orm & drizzle-kit - Database ORM and migration tools
- Neon/Postgres connection configured via DATABASE_URL environment variable

**UI Component Libraries**
- @radix-ui/* components - 20+ accessible UI primitives (dialogs, dropdowns, navigation, etc.)
- @tanstack/react-query - Server state management
- lucide-react - Icon library
- class-variance-authority & clsx - Component variant styling

**Form & Validation**
- react-hook-form - Form state management
- @hookform/resolvers - Form validation integration
- zod - Schema validation (shared between client and server)

**Development Tools**
- Vite - Build tool and dev server
- @replit/* plugins - Replit-specific development enhancements
- tsx - TypeScript execution for server

**Static Data Sources**
- `/public/data/schemes.json` - Government schemes catalog
- `/public/data/stories.json` - Success stories (also stored in database)

### Authentication & Authorization

Currently **not implemented**. The application is designed for public access with:
- Admin dashboard at `/admin` without authentication (intended for internal use)
- Contact and volunteer forms open to all users
- No user accounts or sessions

Future considerations: May add basic authentication for admin routes.

### Internationalization

Custom implementation via LanguageContext:
- Supports English (en) and Marathi (mr)
- Translation objects embedded in components
- Language toggle in navbar
- All user-facing content bilingual

### Key Architectural Decisions

**Storage Abstraction**
- Problem: Need to start development quickly without database setup
- Solution: IStorage interface with MemStorage implementation, allowing seamless swap to database storage
- Trade-off: In-memory data lost on restart, but enables rapid prototyping

**Monorepo Structure**
- Problem: Share types and schemas between client and server
- Solution: Shared folder (`/shared`) with common TypeScript types and Zod schemas
- Benefit: Single source of truth for data models, compile-time type safety

**Static JSON + Database Hybrid**
- Problem: Government schemes data is relatively static but success stories are dynamic
- Solution: Schemes loaded from JSON file, stories managed via database API
- Rationale: Easier content management for static data, dynamic user-generated content in database

**Vite Integration with Express**
- Problem: Need HMR during development but production static serving
- Solution: Conditional Vite middleware in development, static file serving in production
- Benefit: Fast development experience, optimized production builds

**Component Variant System**
- Problem: Need consistent styling across many similar components
- Solution: class-variance-authority (CVA) for type-safe component variants
- Example: Button component with variants (default, outline, ghost) and sizes (sm, default, lg, icon)

**Form Validation Strategy**
- Problem: Need validation on both client and server
- Solution: Drizzle-zod to generate Zod schemas from database schema, shared via `/shared` folder
- Benefit: Single schema definition, DRY principle, type safety end-to-end