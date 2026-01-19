# E-Commerce Lite - Product Dashboard

A complete React + TypeScript product management dashboard built for exam/evaluation purposes.

## 🎯 Features

### Public Features
- **Product List** (`/products`) - Browse all products from Fake Store API
- **Product Detail** (`/products/:id`) - View detailed product information
- **Authentication** (`/login`) - Simulated login system

### Admin Features (Private)
- **Dashboard** (`/dashboard`) - Full CRUD product management
- Add, Edit, and Delete products (local state)
- Search/filter functionality

## 🛠 Tech Stack

- **React 18** with **TypeScript**
- **React Router v6** for routing
- **Context API** for state management
- **Fake Store API** for product data
- **Vite** as build tool

## 📁 Project Structure

```
src/
├── contexts/
│   ├── AuthContext.tsx       # Authentication state management
│   └── ProductContext.tsx    # Product state + API integration
├── hooks/
│   ├── useAuth.ts            # Custom hook for auth
│   └── useProducts.ts        # Custom hook for products
├── pages/
│   ├── Products.tsx          # Public product list page
│   ├── ProductDetail.tsx     # Product detail page
│   ├── Login.tsx             # Login page
│   └── Dashboard.tsx         # Admin CRUD dashboard
├── components/
│   ├── ProductCard.tsx       # Product card component
│   ├── ProductForm.tsx       # Form for add/edit products
│   ├── ErrorBoundary.tsx     # Error boundary wrapper
│   ├── Navbar.tsx            # Navigation component
│   └── PrivateRoute.tsx      # Route guard component
├── types.ts                  # TypeScript type definitions
└── App.tsx                   # Main app with routing
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🔐 Login Credentials

### Admin Access
- **Username:** `admin`
- **Password:** `admin`
- **Permissions:** Full CRUD access to dashboard

### User Access
- **Username:** any other username
- **Password:** any password
- **Permissions:** Can view products and add to cart (simulated)

## 📊 Exam Compliance Checklist

### ✅ Technical Requirements
- [x] TypeScript for all components and hooks
- [x] Context API (AuthContext + ProductContext)
- [x] Custom Hooks (useAuth + useProducts)
- [x] React Router v6 with all required routes
- [x] Private Route implementation
- [x] Error Boundary for product UI

### ✅ React Hooks Usage
- [x] `useEffect` - API fetching in ProductContext
- [x] `useMemo` - Derived data (product filtering, counts)
- [x] `useCallback` - Memoized event handlers
- [x] `useContext` - Consuming contexts
- [x] `useState` - Local component state

### ✅ Routing Features
- [x] React Router v6 implementation
- [x] Dynamic routes (`/products/:id`)
- [x] `Link` and `NavLink` components
- [x] `useNavigate` for programmatic navigation
- [x] `useLocation` for state preservation
- [x] `useParams` for route parameters
- [x] Private route protection

### ✅ Features
- [x] Product list with loading/error states
- [x] Product detail with conditional actions
- [x] Simulated authentication
- [x] Admin dashboard with CRUD
- [x] Search/filter functionality
- [x] Responsive navbar with auth state

## 🎨 Architecture Decisions

### State Management
- **AuthContext**: Manages user authentication and role
- **ProductContext**: Fetches from API, provides CRUD for local state
- **Custom Hooks**: Abstract context consumption for cleaner components

### Performance Optimization
- `useMemo` for filtering products in Dashboard
- `useCallback` for event handlers passed to child components
- `memo` on ProductCard to prevent unnecessary re-renders

### TypeScript
- Explicit interfaces for all data structures
- Type-safe context and hook implementations
- Proper typing for React Router hooks

## 📝 Notes

- Products are fetched from Fake Store API on app load
- CRUD operations are **local only** (no backend persistence)
- Error Boundary catches rendering errors in product components
- Routing includes 404 handling (redirects to `/products`)

## 🏗 Future Enhancements (Optional)

- [ ] Add dark mode toggle
- [ ] Implement pagination
- [ ] Add category filtering
- [ ] Shopping cart persistence
- [ ] Form validation with error messages
- [ ] Loading skeletons

---

**Built with ❤️ for React + TypeScript Exam Evaluation**
