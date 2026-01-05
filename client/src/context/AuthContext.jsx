import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const MOCK_USERS = {
  admin: {
    email: "admin@shop.com",
    password: "admin123",
    role: "admin",
    name: "Адміністратор"
  },
  customer: {
    email: "customer@shop.com",
    password: "customer123",
    role: "customer",
    name: "Клієнт"
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('shop_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email, password) => {
    if (email === MOCK_USERS.admin.email && password === MOCK_USERS.admin.password) {
      const userData = MOCK_USERS.admin;
      setUser(userData);
      localStorage.setItem('shop_user', JSON.stringify(userData));
      toast.success('Вітаємо, Адмін!');
      navigate('/admin'); 
      return;
    }
    
    if (email === MOCK_USERS.customer.email && password === MOCK_USERS.customer.password) {
      const userData = MOCK_USERS.customer;
      setUser(userData);
      localStorage.setItem('shop_user', JSON.stringify(userData));
      toast.success('Вітаємо, Клієнт!');
      navigate('/products');
      return;
    }

    toast.error('Невірний email або пароль');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shop_user');
    toast.success('Ви вийшли з системи');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, isAuth: !!user, isAdmin: user?.role === 'admin', login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);