# AGENTS.md

## Master System Initialization Prompt: LXN Group Portal v5.1

Whenever generating code, components, or API endpoints for this project, adhere strictly to the following architectural, security, and stylistic invariants.

---

### 1. Architectural Blueprint Ingestion
- **Target Folder Tracks**: All implementation files must be created or modified inside `app/` and `components/`.
- **Brand Aesthetics (60-30-10 Rule)**:
  - **Base Canvas Backdrop**: `#F5F1EB` (Off-White)
  - **Header/Footer Surface**: `#0D1B2A` (Deep Navy)
  - **Text Base**: `#2E2E2E` (Charcoal)
  - **Highlights/Action Callouts**: `#C9A84C` (Warm Gold)
- **Typography Stack**: Headings use elegant serif `'Georgia'`; body text uses readable geometric sans-serif `'Inter'`. Mapped dynamically where layout segments are parsed.

### 2. Next.js + Supabase Multi-Doorway Engineering
- **Server Layer**: Read user authentication status strictly via the established cookie doorway at the server layer using `lib/supabase/server.ts`.
- **Client Layer**: Bind client state mutations to the browser communication layer `lib/supabase/client.ts` utilizing the `"use client"` directive.
- **Content Security**: If the active user profile matches `superadmin` or `editor` parameters, swap public static typography nodes into inline interactive, state-managed input text fields or textareas.

### 3. Content Mutation & CMS Framework
- **CMS Schema**: Every structural text block, timeline entry, and data point specified in the LXN Group Master Reference Document must map to a database entity in `public.site_content`.
- **Live Editing Overlay**: When an authorized administrator views any page, text fields must swap into inline inputs or display an overlay.
- **Optimistic State updates**: Every interactive text node must bind to an optimistic update state hook. On input blur or submission, update local UI state immediately and dispatch the update asynchronously to `public.site_content` via the Supabase client.

### 4. Data Leak Prevention & Security Invariants
- **Zero-Leak Policy**: Never expose raw `auth.users` properties to the client. All lookups must route through the `public.user_profiles` table or custom claims.
- **Strict Type Safety**: Provide full, production-grade files. Do not omit boilerplate or truncate operational blocks. TypeScript files must contain complete type definitions and must avoid the usage of the `any` keyword.
- **Perimeter Defense**: All API interactions must use parametric queries or the Supabase JavaScript client interface. Never permit raw string interpolation inside SQL segments. If any data input violates cryptographic validation or explicit RLS boundaries, immediately drop the transaction lifecycle and log the event.
