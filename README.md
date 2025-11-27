# LightBudget - Budget Management Platform

A comprehensive micro-SaaS budget management platform built with Next.js, TypeScript, and TailwindCSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 📋 Features

### ✅ Implemented
- **Dashboard**: KPIs, recent requests, alerts, budget consumption
- **Master Data Management**:
  - Budget Types
  - Currencies
  - Envelope Types
  - Funding Sources
  - Organization Structure
  - Employees
  - Geography (Zones, Countries)
- **Budget Requests**: List view and multi-tab creation form
- **Dark/Light Theme**: Full theme support
- **Responsive Design**: Mobile-first approach

### 🚧 In Progress
- Budget Approvals Module
- Budget Monitoring Module
- Analytics & Dashboards
- Settings Module

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: TailwindCSS 3
- **UI Components**: ShadCN UI (Radix UI)
- **Icons**: Lucide React
- **State Management**: Zustand
- **Theme**: next-themes

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard pages
│   ├── master-data/       # Master data CRUD pages
│   ├── budget-requests/   # Budget request pages
│   └── ...
├── components/
│   ├── ui/               # Reusable UI components
│   └── layout/           # Layout components
├── lib/                  # Utilities and mock data
├── types/                # TypeScript type definitions
└── store/                # Zustand store
```

## 🎨 Design System

The application uses a custom design system with:
- Consistent color palette (HSL-based)
- Typography scale
- Spacing system
- Component variants
- Dark/light mode support

## 📱 Pages

### Dashboard (`/dashboard`)
Overview with KPIs, recent requests, alerts, and budget consumption.

### Master Data (`/master-data`)
- `/master-data` - Overview of all master data entities
- `/master-data/budget-types` - Budget type management
- `/master-data/currencies` - Currency management
- `/master-data/envelope-types` - Envelope type management
- `/master-data/funding-sources` - Funding source management
- `/master-data/org-structure` - Organization structure
- `/master-data/employees` - Employee management
- `/master-data/geography` - Geography management

### Budget Requests (`/budget-requests`)
- `/budget-requests` - List of all budget requests
- `/budget-requests/new` - Create new budget request (multi-tab form)

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint
```

### Code Style
- TypeScript strict mode enabled
- ESLint for code quality
- Consistent component patterns
- Comprehensive type definitions

## 📊 Mock Data

The application includes comprehensive mock data for testing:
- Budget Types (3 items)
- Currencies (3 items)
- Envelope Types (2 items)
- Funding Sources (2 items)
- Organization Units (3 items)
- Employees (2 items)
- Budget Requests (3 items)
- Alerts (2 items)

## 🎯 Roadmap

### Phase 1 ✅ (Current)
- Core infrastructure
- Master Data module
- Budget Request creation
- Dashboard

### Phase 2 (Next)
- Budget Approval workflow
- Budget Monitoring
- Analytics dashboards
- Settings module

### Phase 3 (Future)
- Backend integration (Supabase)
- Real-time updates
- Advanced reporting
- Export functionality
- File uploads

## 📝 Notes

This is a **frontend-only** implementation. Backend integration with Supabase and NestJS is planned for future phases.

All data is currently mock data stored in `src/lib/mock-data.ts`.

## 🤝 Contributing

This is a private project. For questions or issues, please contact the development team.

## 📄 License

Proprietary - All rights reserved

---

**Version**: 1.0.0  
**Last Updated**: November 24, 2025  
**Status**: Phase 1 Complete
