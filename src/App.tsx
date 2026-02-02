import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

// Public Pages
import { HomePage } from '@/pages/public/HomePage';
import { ProductsPage } from '@/pages/public/ProductsPage';
import { ProductDetailPage } from '@/pages/public/ProductDetailPage';
import { LoginPage } from '@/pages/public/LoginPage';
import { RegisterPage } from '@/pages/public/RegisterPage';
import { CartPage } from '@/pages/public/CartPage';
import { ContactPage } from '@/pages/public/ContactPage';

// Customer Pages
import { CheckoutPage } from '@/pages/customer/CheckoutPage';
import { OrdersPage } from '@/pages/customer/OrdersPage';
import { ReceiptPage } from '@/pages/customer/ReceiptPage';

// POS Pages
import { POSPage } from '@/pages/pos/POSPage';

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard';

// Simple placeholder pages for routes not yet implemented
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <h1 className="text-2xl font-bold mb-4">{title}</h1>
      <p className="text-gray-600">This page is under development.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/products" element={<MainLayout><ProductsPage /></MainLayout>} />
        <Route path="/product/:id" element={<MainLayout><ProductDetailPage /></MainLayout>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cart" element={<MainLayout><CartPage /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
        <Route path="/about" element={<MainLayout><PlaceholderPage title="About Us" /></MainLayout>} />

        {/* Customer Routes */}
        <Route path="/checkout" element={
          <ProtectedRoute allowedRoles={['customer', 'admin', 'manager']}>
            <MainLayout><CheckoutPage /></MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute allowedRoles={['customer', 'admin', 'manager']}>
            <MainLayout><OrdersPage /></MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/receipt/:id" element={
          <ProtectedRoute allowedRoles={['customer', 'admin', 'manager']}>
            <MainLayout><ReceiptPage /></MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/order/:id" element={
          <ProtectedRoute allowedRoles={['customer', 'admin', 'manager']}>
            <MainLayout><PlaceholderPage title="Order Details" /></MainLayout>
          </ProtectedRoute>
        } />

        {/* POS Routes - Manager & Admin only */}
        <Route path="/pos" element={
          <ProtectedRoute allowedRoles={['manager', 'admin']}>
            <POSPage />
          </ProtectedRoute>
        } />

        {/* Admin Routes - Admin only */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin', 'manager']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/products" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <PlaceholderPage title="Product Management" />
          </ProtectedRoute>
        } />
        <Route path="/admin/inventory" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <PlaceholderPage title="Inventory Management" />
          </ProtectedRoute>
        } />
        <Route path="/admin/orders" element={
          <ProtectedRoute allowedRoles={['admin', 'manager']}>
            <PlaceholderPage title="Order Management" />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <PlaceholderPage title="User Management" />
          </ProtectedRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedRoute allowedRoles={['admin', 'manager']}>
            <PlaceholderPage title="Reports" />
          </ProtectedRoute>
        } />
        <Route path="/admin/settings" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <PlaceholderPage title="Settings" />
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
