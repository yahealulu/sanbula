# 🌾 سنبلة - معجنات طازجة (Senior Level Refactored Version)

A professional pastry ordering system built with React, TypeScript, and modern architecture patterns.

## 🏗️ Senior-Level Architecture

This project has been refactored to follow senior-level development standards with:

### **Folder Structure**
```
src/
├── app/                    # App-level configuration
│   ├── store/             # Global state management (Zustand)
│   ├── providers/         # Context providers
│   └── router/            # Route configuration
│
├── features/              # Feature-based modules (Domain-Driven Design)
│   ├── orders/           # Order management feature
│   │   ├── components/   # Order-specific components
│   │   ├── hooks/        # Order business logic hooks
│   │   ├── services/     # Order API/data services
│   │   ├── types/        # Order-specific types
│   │   └── store/        # Order slice of state
│   │
│   ├── persons/          # Person management feature
│   │   ├── hooks/
│   │   ├── data/
│   │   └── ...
│   │
│   ├── pastries/         # Pastry catalog feature
│   │   ├── hooks/
│   │   ├── data/
│   │   └── ...
│   │
│   └── invoices/         # Invoice generation feature
│       ├── hooks/
│       ├── services/
│       └── ...
│
├── components/           # Shared UI components
│   ├── ui/              # Base UI components (shadcn/ui)
│   └── common/          # Reusable business components
│
├── pages/               # Page components (route-level)
├── hooks/               # Shared custom hooks
├── lib/                 # Utility functions and configs
├── types/               # Global TypeScript types
└── assets/              # Static assets
```

## 🎯 Key Improvements

### 1. **State Management with Zustand**
- Replaced `useState` with centralized Zustand store
- Proper separation of state and actions
- Built-in selectors for computed values
- Better performance with selective subscriptions

### 2. **Feature-Based Architecture**
- Each feature (orders, persons, pastries, invoices) is isolated
- Clear boundaries between domains
- Easy to scale and maintain
- Follows Domain-Driven Design principles

### 3. **Custom Hooks for Business Logic**
- `usePersonManager` - Person management logic
- `usePastryMenu` - Pastry ordering logic
- `useOrderSummary` - Order summary calculations
- `useFinalInvoice` - Invoice generation logic

### 4. **Service Layer**
- `invoiceService` - Invoice generation and export
- Separation of concerns
- Testable business logic
- Reusable functions

### 5. **Type Safety**
- Centralized TypeScript types in `/types`
- Strong typing across all components
- Type-safe store actions and selectors

### 6. **Component Refactoring**
- Components are now consumers of hooks
- No prop drilling
- Cleaner component code
- Better reusability

## 🚀 Technologies Used

- **React 18.3** - UI library
- **TypeScript 5.8** - Type safety
- **Zustand** - State management
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
npm run dev
```

## 📦 Build

```bash
npm run build
```

## 🔍 Code Quality

```bash
npm run lint
```

## 📝 Example Usage

### Accessing State in Components

```tsx
import { useOrderStore } from '@/app/store/orderStore';

const MyComponent = () => {
  const view = useOrderStore((state) => state.view);
  const setView = useOrderStore((state) => state.setView);
  
  return <div>{/* ... */}</div>;
};
```

### Using Feature Hooks

```tsx
import { usePersonManager } from '@/features/persons/hooks/usePersonManager';

const PersonList = () => {
  const { persons, selectedPerson, setSelectedPerson } = usePersonManager();
  
  return <div>{/* ... */}</div>;
};
```

### Using Services

```tsx
import { downloadInvoice, generateWhatsAppMessage } from '@/features/invoices/services/invoiceService';

const handleDownload = () => {
  downloadInvoice(orders, calculatePersonTotal, calculateGrandTotal);
};
```

## 🎓 Senior-Level Best Practices Applied

1. ✅ **Separation of Concerns** - Clear boundaries between UI, business logic, and data
2. ✅ **Single Responsibility** - Each module/component has one job
3. ✅ **DRY (Don't Repeat Yourself)** - Reusable hooks and services
4. ✅ **Type Safety** - Full TypeScript coverage
5. ✅ **Scalability** - Easy to add new features
6. ✅ **Testability** - Business logic extracted for easy testing
7. ✅ **Maintainability** - Clear structure and naming conventions
8. ✅ **Performance** - Optimized re-renders with Zustand selectors

## 🔄 Next Steps for Further Improvement

- [ ] Add unit tests with Vitest
- [ ] Add integration tests
- [ ] Implement error boundaries
- [ ] Add loading states with React Query
- [ ] Implement optimistic updates
- [ ] Add E2E tests with Playwright
- [ ] Set up CI/CD pipeline
- [ ] Add monitoring and analytics
- [ ] Implement code splitting for better performance

## 📄 License

MIT
