import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/UI/Button';
import './LoginPage.scss';

export const LoginPage = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData.email, formData.password);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">
          <LogIn size={32} color="white" />
        </div>
        <h1>Вхід до TechSource</h1>
        <p className="subtitle">Введіть ваші дані для авторизації</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="example@shop.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Пароль</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <Button type="submit" className="w-100" size="lg">
            Увійти
          </Button>
        </form>

        <div className="test-accounts">
          <p>Тестові акаунти:</p>
          <div className="account-row">
            <strong>Адмін:</strong> admin@shop.com / admin123
          </div>
          <div className="account-row">
            <strong>Клієнт:</strong> customer@shop.com / customer123
          </div>
        </div>
      </div>
    </div>
  );
};