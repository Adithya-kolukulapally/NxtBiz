# NxtBiz Build Phases

This file tracks implementation order against `spec.md`.

## Phase 1: Foundation

Status: started

- Project structure: `client/`, `server/`
- Server config, security middleware, MongoDB connection, Socket.IO bootstrap
- Auth: register, login, refresh, logout, current user
- Roles: Admin, Manager, Employee, Viewer
- Core Mongoose models
- Dashboard route foundation
- Frontend auth routes, protected layout, navigation, dashboard shell
- Seed script for local Admin, sample customer, workflow, and agents
- Authenticated API stubs for remaining spec routes

Verification notes:

- Server build script passes.
- Client production build passes after dependency installation.
- `npm audit --prefix client` reports three high severity findings in the Vite/esbuild chain. The automated fix upgrades to Vite 8, while `spec.md` currently requires Vite 6, so this is tracked for an explicit spec decision.

## Phase 2: CRM Core

- Customers CRUD
- Customer 360
- CRM notes and activity timeline
- Business health score calculation

## Phase 3: Email Intelligence and Agent Orchestration

- Email processing
- Intent, sentiment, urgency, confidence, auto-response, recommendations
- Agent planner and execution records
- Redis/BullMQ queue with synchronous fallback

## Phase 4: Operations Modules and Realtime

- Meetings
- Tickets
- Notifications
- Socket.IO event emissions and React Query invalidation

## Phase 5: Invoices, Reports, and PDFs

- Invoice management
- Report generation
- PDFKit generation in `server/storage/pdfs`
- `/pdfs` static serving

## Phase 6: Workflow Runtime and Memory

- Workflow builder records
- Workflow execution rules
- Memory search
- Runtime settings

## Phase 7: Verification and Branding

- Full NxtBiz visible branding pass
- Client and server builds
- Auth, dashboard, email, orchestration, PDF, workflow, and Socket.IO verification
