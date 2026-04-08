# Smart Manufacturing Quality Control System

## Overview

Full-stack web application for manufacturing quality control monitoring. Built with React + Vite frontend and Express backend in a pnpm monorepo.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Recharts + shadcn/ui
- **Backend**: Express 5 (TypeScript)
- **Routing**: Wouter (frontend)
- **API codegen**: Orval (from OpenAPI spec → React Query hooks + Zod schemas)
- **Build**: esbuild (CJS bundle for server)

## Features

- **Dashboard**: Real-time stats (Total Products, Defects, Batches, Alerts), weekly trend charts, defect distribution charts
- **Upload (Inspection)**: Image upload with preview, AI quality inspection placeholder
- **Batch Tracking**: Table of all production batches, create new batch
- **Reports**: Generate quality control reports (summary, detailed, defect-analysis)
- **AI Chat**: Chat interface with dummy AI replies (ready for LLM integration)
- **Alerts**: System notifications with severity levels

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## API Routes

All routes served under `/api`:

- `GET /api/healthz` — health check
- `GET /api/dashboard` — dashboard stats
- `GET /api/dashboard/chart-data` — chart data
- `POST /api/upload` — image quality inspection (AI placeholder)
- `GET /api/batch` — list all batches
- `POST /api/batch` — create new batch
- `POST /api/report` — generate report
- `POST /api/chat` — AI chat (placeholder, ready for LLM integration)
- `GET /api/alerts` — system alerts

## AI Integration Points

The backend is structured with clear comments marking where AI/ML should be added:

- `src/routes/upload.ts` — Replace placeholder with ML model inference (image defect detection)
- `src/routes/chat.ts` — Replace dummy replies with real LLM calls (OpenAI, Anthropic, etc.)
- `src/routes/dashboard.ts` — Replace static data with real DB queries and ML metrics
- `src/routes/report.ts` — Replace with AI-powered report generation and PDF export

## Artifacts

- `artifacts/qc-dashboard` — React + Vite frontend at `/`
- `artifacts/api-server` — Express API server at `/api`

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
