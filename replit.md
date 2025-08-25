# Overview

This is a full-stack web application built with React, TypeScript, Express.js, and Drizzle ORM. The project appears to be a portfolio/business website for a development team called "SparkBubble" that showcases their services, process, and allows potential clients to contact them. The application features a modern, professional design with a contact form system that stores inquiries in a PostgreSQL database.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Navigation**: Wouter for lightweight client-side routing
- **Design System**: Custom CSS variables with a minimal 3-color palette (white, blue accent #2563eb, gray #64748b) following modern design principles inspired by major tech companies

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with endpoints for contact form submissions and data retrieval
- **Database Integration**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Error Handling**: Centralized error handling middleware with proper status codes and JSON responses

## Data Storage Solutions
- **Primary Database**: PostgreSQL configured via DATABASE_URL environment variable
- **ORM**: Drizzle ORM for schema definition and database operations
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Migration System**: Drizzle Kit for database schema migrations stored in `/migrations` directory

## Database Schema
- **Users Table**: Basic user management with id, username, and password fields
- **Contacts Table**: Comprehensive contact form storage including personal info, project details, services, budget, timeline, and messages
- **Data Types**: Support for arrays (services), timestamps, and boolean flags

## External Dependencies
- **Database**: Neon Database serverless PostgreSQL (@neondatabase/serverless)
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Icons**: Lucide React for consistent iconography
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Development Tools**: Replit-specific plugins for runtime error handling and development environment integration
- **Styling**: PostCSS with autoprefixer for CSS processing