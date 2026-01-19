import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProductProvider } from './contexts/ProductContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <div className="app">
            <Navbar />
            <Routes>
              {/* Root redirects to products */}
              <Route path="/" element={<Navigate to="/products" replace />} />

              {/* Public routes */}
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/login" element={<Login />} />

              {/* Private route - Admin Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />

              {/* 404 fallback */}
              <Route path="*" element={<Navigate to="/products" replace />} />
            </Routes>
          </div>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
