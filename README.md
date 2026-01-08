# PulseMetrics - Product Analytics Dashboard

A recruiter-grade SaaS Product Analytics Dashboard built with React, TypeScript, and modern web technologies. This dashboard demonstrates professional state architecture, performance optimizations, and excellent UX patterns.

## 🚀 Features

- **Dashboard Overview**: KPIs, growth charts, conversion funnels, channel analytics, activity feeds, and AI-like insights
- **User Management**: Comprehensive user table with filtering, sorting, pagination, and user detail drawer
- **Reports**: Saved report presets, advanced filtering, and export options
- **Settings**: Profile management, security settings, notifications, and billing preferences
- **Dark Mode**: Beautiful dark theme with light mode toggle
- **Responsive Design**: Mobile-friendly with collapsible sidebar
- **Optimistic Updates**: Instant UI feedback with automatic rollback on errors
- **Loading States**: Skeleton loaders, error states, and empty states throughout

## 🛠 Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** for styling
- **React Router** for routing
- **TanStack Query (React Query)** for server state management
- **Zustand** for client/UI state
- **Recharts** for data visualization
- **React Hook Form** + **Zod** for form validation
- **Framer Motion** for subtle animations
- **Lucide React** for icons

## 📁 Project Structure

```
src/
  app/
    App.tsx              # Main app component
    routes.tsx           # Route definitions
    providers.tsx        # QueryClient, Router providers
  pages/
    Dashboard.tsx        # Dashboard page
    Users.tsx            # Users page
    Reports.tsx          # Reports page
    Settings.tsx         # Settings page
  components/
    layout/              # Layout components (Sidebar, Topbar, PageShell)
    dashboard/           # Dashboard-specific components
    users/               # User management components
    common/              # Reusable UI components
  api/
    mockServer.ts        # Mock API with latency simulation
    endpoints.ts         # React Query hooks
  mock/
    seed.ts             # Data generation
    types.ts            # TypeScript types
  state/
    uiStore.ts          # Zustand store for UI state
  hooks/                # Custom React hooks
  utils/                # Utility functions
  styles/
    tokens.css          # CSS variables and design tokens
```

## 🏗 Architecture

### State Management

**Server State (TanStack Query)**
- All API data fetching and caching
- Automatic refetching and background updates
- Optimistic updates with rollback on error
- Query key strategy: `['resource', params]`

**Client State (Zustand)**
- UI preferences (theme, sidebar state)
- Table preferences (page size)
- Toast notifications
- Confirm dialogs

**Derived State**
- Computed metrics in `utils/analytics.ts`
- Memoized with `useMemo` for performance

### Query Key Strategy

```typescript
queryKeys = {
  overview: (dateRange) => ['overview', dateRange],
  timeseries: (metric, dateRange) => ['timeseries', metric, dateRange],
  users: (params) => ['users', params],
  user: (id) => ['user', id],
  // ...
}
```

### Optimistic Updates

User suspend/reactivate mutations use optimistic updates:

1. Cancel outgoing queries
2. Snapshot previous value
3. Optimistically update UI
4. Rollback on error
5. Invalidate and refetch on success

Example:
```typescript
onMutate: async (userId) => {
  await queryClient.cancelQueries({ queryKey: queryKeys.user(userId) });
  const previousUser = queryClient.getQueryData(queryKeys.user(userId));
  queryClient.setQueryData(queryKeys.user(userId), (old) => ({
    ...old,
    status: 'suspended'
  }));
  return { previousUser };
},
onError: (err, userId, context) => {
  if (context?.previousUser) {
    queryClient.setQueryData(queryKeys.user(userId), context.previousUser);
  }
}
```

## 🎨 Design System

### Design Tokens

CSS variables defined in `styles/tokens.css`:
- Colors (background, surface, text, accent, etc.)
- Border radius
- Shadows
- Spacing scale

### Component Patterns

- **Card**: Base container with consistent padding and styling
- **Button**: Multiple variants (primary, secondary, ghost, danger)
- **Input/Select**: Consistent form controls with error states
- **Badge**: Status indicators with color variants
- **Skeleton**: Loading placeholders
- **EmptyState/ErrorState**: UX states for edge cases

## ⚡ Performance Optimizations

1. **Code Splitting**: Pages loaded with `React.lazy` and `Suspense`
2. **Memoization**: Heavy computations memoized with `useMemo`
3. **Stable Props**: Callbacks wrapped with `useCallback` where needed
4. **Query Optimization**: `keepPreviousData` for smooth transitions
5. **Debounced Search**: User search debounced to reduce API calls
6. **Virtualization Ready**: Table structure supports virtualization for large datasets

### Lighthouse Targets

- Performance: >= 90
- Accessibility: >= 90
- Best Practices: >= 90
- SEO: N/A (internal dashboard)

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app runs on `http://localhost:5173` by default.

### Simulating Slow Network

The mock API already includes latency simulation (400-1200ms). To test slower networks:

1. Open Chrome DevTools
2. Go to Network tab
3. Throttle to "Slow 3G" or "Fast 3G"

## 📊 Mock Data

The dashboard uses a realistic mock API that:
- Generates 100-1500 users with realistic data
- Simulates API latency (400-1200ms)
- Random 10% error rate for mutations
- Time-series data for charts
- Activity feeds with various event types

## 🧪 Testing Considerations

While tests aren't included in this build, the architecture supports:
- Unit tests for utility functions
- Component tests with React Testing Library
- Integration tests for user flows
- E2E tests with Playwright/Cypress

## 📝 Notes

- All mutations (suspend/reactivate, save settings) have a 10% chance of failing to demonstrate error handling
- CSV/PDF exports are mocked (show toast notifications)
- User search is debounced by 300ms
- Date range picker supports quick presets (7/30/90 days)
- Theme preference is persisted in localStorage

## 🎯 Future Enhancements

- Real backend integration
- Advanced filtering and saved views
- Real-time updates via WebSocket
- Export functionality (CSV/PDF generation)
- User activity timeline with real events
- Advanced analytics and custom date ranges
- Multi-workspace support

## 📄 License

This project is built as a demonstration of modern React patterns and best practices.

