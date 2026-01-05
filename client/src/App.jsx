import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { LoginPage } from './pages/Auth/LoginPage';
import { ProductsPage } from './pages/ProductsPage';
import { AdminPage } from './pages/Admin/AdminPage';
import { ProductFormPage } from './pages/Admin/ProductFormPage';
import { ProfilePage } from './pages/ProfilePage';
import { CartPage } from './pages/CartPage';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (

    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/products" replace />} />
        
        <Route path="products" element={<ProductsPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="cart" element={<CartPage />} />
        
        <Route path="profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
        
        <Route path="admin" element={
          <ProtectedRoute adminOnly={true}>
            <AdminPage />
          </ProtectedRoute>
        } />
        
        <Route path="admin/create" element={
          <ProtectedRoute adminOnly={true}>
            <ProductFormPage />
          </ProtectedRoute>
        } />
        
        <Route path="admin/edit/:id" element={
          <ProtectedRoute adminOnly={true}>
            <ProductFormPage />
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<h2>404</h2>} />
      </Route>
    </Routes>
  );
}

export default App;