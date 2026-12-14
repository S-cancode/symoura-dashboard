# Symoura Dashboard - CLAUDE.md

## Project Overview

This is the **client-facing dashboard** for Symoura, an invoice automation service for UK SMEs. This dashboard allows finance managers to monitor the status of automated invoices, manage exceptions, oversee suppliers, view analytics, and configure automation settings.

### Business Context

**Symoura** automates invoice processing from email → AI extraction → validation → accounting software integration. The backend n8n workflow (located at `/Users/shivandongha/dev/Symoura/symoura_n8n/`) handles the automation, while this dashboard provides visibility and control to clients.

**Key Features:**
- Monitor invoice processing pipeline
- Review and resolve exceptions (flagged invoices requiring manual intervention)
- Manage supplier database
- View processing analytics and reports
- Configure automation rules and thresholds

## Tech Stack

- **Framework:** Next.js 16.1.6 (App Router)
- **React:** 19.2.3
- **TypeScript:** 5.x
- **Styling:** Tailwind CSS 4.x
- **Build Tool:** Turbopack (Next.js default)
- **Node:** v20+ recommended

## Project Structure

```
symoura_dashboard/
├── app/
│   ├── (dashboard)/           # Dashboard layout group
│   │   ├── layout.tsx         # Shared layout with Sidebar
│   │   ├── dashboard/         # Main dashboard overview
│   │   ├── invoices/          # Invoice list and detail pages
│   │   ├── exceptions/        # Exception management (NEW)
│   │   ├── suppliers/         # Supplier database (NEW)
│   │   ├── reports/           # Analytics and charts (NEW)
│   │   └── settings/          # Configuration panel (NEW)
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Root page (redirects to /dashboard)
│   └── globals.css            # Global styles
├── components/
│   ├── ui/                    # Base UI components (Card, Button, Badge, etc.)
│   ├── layout/                # Layout components (Sidebar, Header)
│   ├── dashboard/             # Dashboard-specific components
│   ├── exceptions/            # Exception page components
│   ├── suppliers/             # Supplier page components
│   ├── reports/               # Report page and chart components
│   ├── settings/              # Settings page and form components
│   └── shared/                # Shared utility components
├── lib/
│   ├── types.ts               # TypeScript type definitions
│   └── mock-data.ts           # Mock data and utility functions
├── public/                    # Static assets
├── next.config.ts             # Next.js configuration
├── tailwind.config.js         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

## Current Implementation Status

### ✅ Completed Pages (All Connected to Live Google Sheets Data)

1. **Dashboard** (`/dashboard`) ✅ **LIVE DATA**
   - Overview stats cards calculated from real Google Sheets data
   - Real activity feed from invoice processing events
   - Processing pipeline visualization with actual counts
   - Exception list showing real RED status invoices
   - Server-side rendering for fast initial load

2. **Invoices** (`/invoices`, `/invoices/[id]`) ✅ **LIVE DATA**
   - Real-time invoice list from Google Sheets via `/api/invoices`
   - Filter by status (approved, awaiting_approval, exception, validating)
   - Detailed invoice view with actual data
   - Traffic light status mapping (GREEN/AMBER/RED → statuses)
   - Loading states and error handling

3. **Exceptions** (`/exceptions`) ✅ **LIVE DATA**
   - Live exception data filtered from Google Sheets
   - Real stats (total active, high priority count, exception rate)
   - Filter by exception type and status
   - Priority calculated from invoice amounts
   - Empty state when no active exceptions

4. **Suppliers** (`/suppliers`) ✅ **LIVE DATA**
   - Suppliers aggregated from invoice data
   - Real spend totals and invoice counts
   - Search and filter functionality
   - Top suppliers by spend ranking
   - Auto-generated from Google Sheets invoices

5. **Reports** (`/reports`) ✅ **LIVE DATA**
   - Date range selector (7/30/90 days) with real filtering
   - KPIs calculated from actual invoice data
   - **Charts** (pure CSS/SVG - no external dependencies):
     - Exception Rate Trend (from daily data)
     - Invoice Status Breakdown (donut chart)
     - Monthly Invoice Volume (bar chart)
     - Exception Types (horizontal bar chart)
     - Top Suppliers by Spend (horizontal bar chart)
   - Analytics endpoint `/api/reports?days=X`

6. **Settings** (`/settings`)
   - Multi-section settings panel with sidebar navigation
   - Currently using mock data (not connected to Google Sheets)
   - **General:** Company info, VAT number, regional settings
   - **Automation Rules:** Auto-approval, thresholds, duplicate detection
   - **Validation:** VAT validation rules and tolerances
   - **Notifications:** Email and Slack preferences
   - **Integrations:** Xero status, n8n workflow config
   - **User Management:** Team members and roles

### 🎨 Design System

**Color Palette:**
- Primary: Navy `#1A3D5C`
- Secondary: Brown `#8B6F47`
- Success: Emerald `#10B981`
- Warning: Amber `#F59E0B`
- Error: Red `#EF4444`
- Info: Blue `#3B82F6`
- Neutral: Gray scale

**Typography:**
- Headings: `text-lg` to `text-3xl`
- Body: `text-sm`
- Meta/Labels: `text-xs`
- Font: System font stack (optimized by Next.js)

**Spacing:**
- Sections: `gap-6`
- Related items: `gap-3`
- Card padding: `p-6`
- Component spacing: Consistent with Tailwind scale

**Components:**
- Cards: Rounded corners `rounded-xl`, subtle shadows
- Buttons: Primary (navy), Ghost, Danger variants
- Tables: Hover states, sortable headers, responsive overflow
- Forms: Consistent input styling with focus rings

### 📊 Mock Data Structure

All mock data is located in `lib/mock-data.ts`:

**Core Data:**
- `mockInvoices` - 10 realistic UK invoices with full details
- `mockSuppliers` - 15 UK suppliers with VAT numbers, addresses, payment terms
- `mockExceptionsExtended` - 7 exceptions with priority, status, assignments
- `mockSettings` - Complete settings configuration
- `mockTeamMembers` - 4 team members with roles

**Generated Data:**
- `mockActivities` - Activity feed from invoice audit trails
- `mockPipelineStages` - Invoice counts per status
- `mockDashboardStats` - Aggregate statistics
- `mockSupplierStats` - Supplier metrics
- `mockExceptionStats` - Exception metrics

**Utility Functions:**
- `formatCurrency()` - UK currency formatting (GBP)
- `formatDate()` - UK date formatting (DD/MM/YYYY)
- `formatDateTime()` - Date with time
- `getRelativeTime()` - "2h ago" style formatting
- `generateReportData()` - Generate chart data for reports
- `calculateExceptionRate()` - Compute exception percentage
- And more...

## Running the Project

### Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` (redirects to `/dashboard`)

**Note:** If you encounter Turbopack crashes, try:
```bash
rm -rf .next
npm run dev
```

### Production Build

```bash
npm run build
npm run start
```

### Type Checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

## Key Type Definitions

Located in `lib/types.ts`:

**Invoice Processing:**
- `Invoice` - Complete invoice with line items, validation, audit trail
- `InvoiceStatus` - 6 statuses: received → validating → awaiting_approval → approved → synced → exception
- `ExceptionType` - 5 types: supplier_mismatch, amount_threshold, missing_po, duplicate_invoice, invalid_vat

**Exceptions:**
- `ExceptionExtended` - Exception with status, priority, assignment
- `ExceptionStatus` - active, in_review, resolved
- `ExceptionPriority` - high, medium, low

**Suppliers:**
- `Supplier` - Supplier with contact, spend, payment terms, status
- `SupplierStatus` - approved, pending, blocked

**Reports:**
- `ReportMetrics` - KPIs and trends
- `ChartData` - Data structures for all chart types
- `TimeSeriesData` - Date/value pairs for line charts

**Settings:**
- `Settings` - Complete settings configuration
- `TeamMember` - User with role and access
- `ApprovalThreshold` - Approval rules by amount

## Component Architecture

### Reusable UI Components (`components/ui/`)
- `Card` - Container with optional header, configurable padding
- `Button` - Multiple variants (default, ghost, danger), sizes (sm, md, lg)
- `Badge` - Status badges (success, warning, error, info)
- `StatusPill` - Invoice status indicator

### Layout Components (`components/layout/`)
- `Sidebar` - Navigation with active state, user profile
- `Header` - Page title and subtitle

### Shared Components (`components/shared/`)
- `EmptyState` - Consistent empty state with icon and message
- `SearchInput` - Styled search with icon

### Page-Specific Components
Each page has its own folder with specialized components:
- `components/exceptions/` - Exception filters, table, stats
- `components/suppliers/` - Supplier table, stats, status indicators
- `components/reports/` - KPI cards, chart components (line, bar, donut)
- `components/settings/` - Settings sidebar, form components (Toggle, InputField, Dropdown), user table

## Integration Points ✅ COMPLETE

### Google Sheets Integration (IMPLEMENTED)

The dashboard is now fully connected to Google Sheets using the Google Sheets API v4:

**Implementation:**
- Package: `googleapis` (Google Sheets API v4 client)
- Authentication: Service account credentials (`google-credentials.json`)
- Spreadsheet ID: `1IfeFLyv_eioJtxpjUIgLd_EQOzSZXCfWMB6ab_I4cpU`
- Sheet Name: "Invoice Tracker"

**Architecture:**

1. **Google Sheets Helper** (`lib/googleSheets.ts`)
   - `fetchInvoicesFromSheet()` - Fetches raw data from Google Sheets
   - `mapSheetRowToInvoice()` - Transforms sheet rows to Invoice objects
   - Traffic light status mapping: GREEN → approved, AMBER → awaiting_approval, RED → exception

2. **API Routes** (`app/api/`)
   - `/api/invoices` - Returns all invoices from Google Sheets
   - `/api/suppliers` - Aggregates supplier data from invoices
   - `/api/reports?days=X` - Analytics with date range filtering

3. **Data Flow:**
   - **Dashboard Page:** Server Component → Direct Google Sheets fetch
   - **Other Pages:** Client Components → Fetch from API routes → API routes fetch from Google Sheets

**Data Mapping:**
- **Invoices** → Direct mapping from "Invoice Tracker" tab (34 invoices)
- **Exceptions** → Filtered from invoices where status === 'exception' (9 exceptions)
- **Suppliers** → Aggregated from invoice supplier field (8 unique suppliers)
- **Activities** → Derived from invoice timestamps and status changes
- **Stats** → Calculated from invoice data aggregations
- **Reports** → Time series and analytics generated from invoice data

**Status Mapping:**
```typescript
// Traffic Light System from Google Sheets
"GREEN" → "approved"
"AMBER" → "awaiting_approval"
"RED" → "exception"
"VALIDATING" → "validating"
```

**Current Data:** 34 invoices (1 approved, 21 awaiting approval, 9 exceptions, 3 validating)

## Environment Variables

### Current Implementation

**Google Sheets API:** Service account credentials are stored in `google-credentials.json` (in project root, gitignored)

The application reads credentials directly from this file:
```typescript
// lib/googleSheets.ts
const auth = new google.auth.GoogleAuth({
  keyFile: './google-credentials.json',
  scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});
```

**Spreadsheet Configuration:**
- Spreadsheet ID: `1IfeFLyv_eioJtxpjUIgLd_EQOzSZXCfWMB6ab_I4cpU`
- Sheet Name: `"Invoice Tracker"`
- Range: `A2:Z` (headers in row 1, data starts row 2)

**No .env.local variables needed** for current Google Sheets integration.

### Future Environment Variables

When adding authentication or additional services, add to `.env.local`:

```bash
# Authentication (future)
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000

# n8n Webhooks (if adding real-time sync)
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://n8n.symoura.io
N8N_API_KEY=...

# Production deployment
NEXT_PUBLIC_DASHBOARD_URL=https://dashboard.symoura.com
```

## Authentication (Future)

This dashboard will need authentication when deployed. Recommended approach:

1. **NextAuth.js** for authentication
2. **Auth0** or **Clerk** for user management
3. **Row-level security** - Only show clients their own invoices
4. **API key authentication** for n8n webhook integration

Add authentication by:
```bash
npm install next-auth
```

Then protect routes with middleware or session checks.

## Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Configure environment variables
3. Deploy (auto-deploys on push to main)

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

### Environment-Specific Builds
- **Development:** `npm run dev` (hot reload, Turbopack)
- **Production:** `npm run build && npm start` (optimized)
- **Preview:** Use Vercel preview deployments

## Testing Checklist

Before deploying:
- [ ] All pages load without errors
- [ ] Navigation works between all pages
- [ ] Tables are sortable and filterable
- [ ] Forms and inputs are functional
- [ ] Charts render correctly
- [ ] Mobile responsive (test at 375px, 768px, 1024px)
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] Production build succeeds (`npm run build`)
- [ ] All mock data displays correctly
- [ ] Empty states show appropriately

## Known Issues / Limitations

1. **Turbopack Crashes:** Occasionally Next.js 16.1.6 with Turbopack may crash. Solution: Clear `.next` directory and restart.

2. **No Authentication:** Dashboard is currently open access. Needs auth before production deployment.

3. **Charts are CSS-based:** Simple charts built with CSS/SVG. For more advanced charts, consider adding Recharts or Chart.js.

4. **No Real-time Updates:** Dashboard doesn't auto-refresh. Consider adding polling or WebSocket connection for live updates when invoice data changes in Google Sheets.

5. **Settings Page Mock Data:** The Settings page still uses mock data as it doesn't pull from Google Sheets (settings would be stored in a separate database/config file in production).

6. **Read-only Data:** Currently only fetching data from Google Sheets. Exception resolution, supplier editing, and other actions are not yet connected to update the sheet.

## Next Steps

### ✅ Phase 1: Data Integration (COMPLETE)
- [x] Connect to Google Sheets from n8n workflow
- [x] Create API routes for fetching invoices, suppliers, exceptions, reports
- [x] Replace mock data with real data on all main pages
- [x] Add loading states and error handling
- [x] Traffic light status mapping (GREEN/AMBER/RED)
- [x] Data aggregation for suppliers and analytics

**Current Status:** Dashboard, Invoices, Exceptions, Suppliers, and Reports pages all pulling live data from Google Sheets (34 invoices from spreadsheet `1IfeFLyv_eioJtxpjUIgLd_EQOzSZXCfWMB6ab_I4cpU`)

### Phase 2: Enhanced Features (RECOMMENDED NEXT)
- [ ] Make exception actions functional (resolve, reassign, add notes)
  - [ ] Create `/api/exceptions/[id]/resolve` endpoint
  - [ ] Add Google Sheets update capability (change status from RED → GREEN)
  - [ ] Add notes/comments functionality
- [ ] Add supplier management functionality
  - [ ] Create separate "Suppliers" tab in Google Sheets
  - [ ] Add/edit/block supplier functionality
  - [ ] Supplier detail panel with invoice history
- [ ] Make report exports functional (PDF, Excel, CSV)
  - [ ] Add export buttons to reports page
  - [ ] Generate CSV/Excel from report data
  - [ ] PDF report generation with charts
- [ ] Add bulk actions for invoices/exceptions
  - [ ] Multi-select checkboxes on tables
  - [ ] Bulk approve/reject actions
  - [ ] Bulk exception resolution
- [ ] Implement settings persistence
  - [ ] Create settings configuration in Google Sheets or JSON file
  - [ ] Save/load automation rules and thresholds
  - [ ] Connect settings to n8n workflow configuration

### Phase 3: Real-time Features
- [ ] Add polling for live updates
  - [ ] Auto-refresh invoice data every 30-60 seconds
  - [ ] Show "New invoice" notifications
- [ ] Implement WebSocket or Server-Sent Events for real-time updates
- [ ] Add toast notifications for new exceptions
- [ ] Add sound/browser notifications for critical exceptions
- [ ] Add optimistic UI updates (update UI immediately, sync in background)

### Phase 4: Authentication & Multi-tenancy
- [ ] Implement NextAuth.js or Clerk
- [ ] Add login/logout functionality
- [ ] Implement row-level security (clients see only their data)
  - [ ] Add "ClientID" column to Google Sheets
  - [ ] Filter invoices by authenticated user's client ID
- [ ] Add user roles and permissions (Admin/Manager/Viewer)
- [ ] Add team member management (invite users, assign roles)

### Phase 5: Production Deployment
- [ ] Set up production environment variables
- [ ] Deploy to Vercel/hosting platform
- [ ] Configure custom domain (e.g., dashboard.symoura.com)
- [ ] Set up monitoring and error tracking (Sentry, LogRocket)
- [ ] Add analytics (PostHog, Plausible)
- [ ] Security audit (API rate limiting, input validation)
- [ ] Performance optimization (caching, CDN)

## File Locations Reference

**n8n Workflow Backend:**
`/Users/shivandongha/dev/Symoura/symoura_n8n/CLAUDE.md`

**Marketing Website:**
`/Users/shivandongha/dev/Symoura/symoura_website/`

**This Dashboard:**
`/Users/shivandongha/dev/symoura_dashboard/`

## Support & Documentation

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs
- React: https://react.dev

---

**Last Updated:** February 8, 2026
**Version:** 1.1.0
**Status:** ✅ Fully integrated with Google Sheets - All pages showing live invoice data
