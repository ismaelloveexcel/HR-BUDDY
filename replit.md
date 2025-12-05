# HR Assistant - Employee Management System

## Overview

An AI-powered HR assistant application designed for startups in Abu Dhabi. The system manages employee records, generates HR documents (employment certificates, NOC letters, contracts) in both English and Arabic, tracks visa/passport expirations, integrates with Microsoft Outlook and OneDrive, and provides an AI chatbot for HR task automation.

**Core Purpose**: Streamline HR operations for small businesses by automating document generation, tracking compliance deadlines, and centralizing employee data management with bilingual support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite for build tooling and development

**Routing**: Wouter for client-side routing - lightweight alternative to React Router

**UI Component System**: 
- shadcn/ui component library (Radix UI primitives + Tailwind CSS)
- "New York" style variant with custom theming
- Material Design principles with productivity app influences (Linear, Notion, Asana)
- Dark/light theme support via ThemeProvider context

**Design System**:
- Typography: Inter font for UI/body, JetBrains Mono for monospace (IDs, codes)
- Spacing: Tailwind utilities with standardized scale (2, 4, 6, 8, 12, 16, 20)
- Bilingual support: Design accommodates RTL layouts for Arabic
- Information density optimized for data-heavy enterprise use

**State Management**:
- TanStack Query (React Query) for server state management
- React Context for theme state
- Local component state for UI interactions

**Key Pages**:
- Dashboard: Overview statistics and recent tasks
- Employees: Employee directory with search/filter
- Documents: Document library with generation capabilities
- Todos: Task management with AI-generated suggestions
- Outlook/OneDrive: Microsoft 365 integrations
- Assistant: AI chatbot interface
- Settings: Application configuration

### Backend Architecture

**Runtime**: Node.js with Express.js

**Language**: TypeScript with ES modules

**API Design**: RESTful endpoints under `/api` prefix
- `/api/employees` - CRUD operations for employee records
- `/api/documents` - Document management and generation
- `/api/todos` - Task list operations
- `/api/assistant/chat` - AI chatbot interactions

**Development Setup**:
- Vite middleware mode for HMR in development
- Custom request/response logging middleware
- Error handling with structured JSON responses

**Data Validation**: Zod schemas for runtime type validation, shared between client and server via `@shared` directory

**Code Organization**:
- `server/routes.ts` - API endpoint definitions
- `server/storage.ts` - Data access layer abstraction
- `server/db.ts` - Database client initialization
- `shared/schema.ts` - Shared data models and validation schemas

### Data Storage

**Database**: PostgreSQL via Neon serverless platform

**ORM**: Drizzle ORM for type-safe database queries
- Schema definition in `shared/schema.ts`
- Migration files in `migrations/` directory
- Connection pooling via `@neondatabase/serverless`

**Database Schema**:

1. **users** - Authentication and user accounts
   - id (UUID primary key)
   - username (unique)
   - password (hashed)

2. **employees** - Core employee records
   - Personal info: name, email, phone, avatar, dateOfBirth, nationality
   - Employment: position, department, status (active/on-leave/probation), joinDate
   - Documents: passportNumber, passportExpiry, emiratesIdNumber, emiratesIdExpiry, visaNumber, visaExpiry, laborCardNumber, laborCardExpiry
   - Timestamps: createdAt, updatedAt

3. **documents** - Generated HR documents
   - name, type, language (en/ar/both)
   - employeeId (foreign key to employees)
   - content (text), filePath (storage path)
   - createdAt timestamp

4. **todos** - Task management
   - title, description
   - completed (boolean)
   - priority (low/medium/high)
   - source (manual/email/ai)
   - dueDate, assignedTo (employee reference)
   - createdAt timestamp

**Key Storage Features**:
- Employee search functionality
- Expiring document detection (passport, visa, labor card)
- Soft delete capability for employees
- Document association with employees

### Authentication & Authorization

**Current State**: Basic authentication structure in place (users table exists)

**Implementation Pattern**: Username/password authentication expected, but endpoints not yet implemented in routes

**Security Considerations**: Password hashing required (schema includes password field), session management needed

### External Dependencies

**AI Integration**: 
- OpenAI API via Replit AI Integrations
- Uses Replit-provided credentials (AI_INTEGRATIONS_OPENAI_BASE_URL, AI_INTEGRATIONS_OPENAI_API_KEY)
- Powers the AI assistant chatbot for HR task automation
- No separate OpenAI API key required - uses Replit credits

**Microsoft 365 Integration** (Blocked - Requires Admin Approval):
- Outlook integration for email-based task detection
- OneDrive integration for document storage/retrieval
- Pages exist in UI (`/outlook`, `/onedrive`) but backend integration not yet implemented
- **LIMITATION**: User's organization requires admin consent for third-party app connections
- **Workaround**: Replit's OneDrive/Outlook connectors were attempted but dismissed due to admin approval requirement
- **Future**: When IT approves, can re-enable via Replit integrations or manual OAuth with Azure app registration
- **Alternative**: Manual file upload/download can be used instead of OneDrive integration

**UI Component Libraries**:
- @radix-ui/* - Headless accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- cmdk - Command menu component
- react-day-picker - Calendar/date selection
- lucide-react - Icon system

**Styling & CSS**:
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer
- Custom CSS variables for theming in `client/src/index.css`

**Form Management**:
- react-hook-form - Form state and validation
- @hookform/resolvers - Zod integration for form validation

**Development Tools**:
- @replit/vite-plugin-* - Replit-specific development plugins
- tsx - TypeScript execution for development server
- esbuild - Production server bundling

**Date Utilities**: date-fns for date formatting and manipulation

**Build & Deployment**:
- Vite for frontend bundling
- esbuild for server bundling
- Static file serving from `dist/public` in production