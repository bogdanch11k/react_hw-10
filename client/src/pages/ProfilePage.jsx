import React from 'react';
import { User, Mail, Shield, Key } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI/Button';
import './ProfilePage.scss';

export const ProfilePage = () => {
  const { user, logout } = useAuth();

  if (!user) return <div>Необхідно увійти</div>;

  return (
    <div className="profile-page">
      <div className="profile-header-card">
        <div className="avatar-circle">
          <User size={48} color="white" />
        </div>
        <h1>{user.name}</h1>
        <span className="role-badge">{user.role === 'admin' ? 'Адміністратор' : 'Клієнт'}</span>
      </div>

      <h2 className="section-title">Особиста інформація</h2>

      <div className="info-grid">
        <div className="info-card">
          <div className="icon-box blue"><Mail size={20} /></div>
          <div>
            <label>Email</label>
            <div className="value">{user.email}</div>
          </div>
        </div>

        <div className="info-card">
          <div className="icon-box purple"><Shield size={20} /></div>
          <div>
            <label>Роль</label>
            <div className="value">
              {user.role === 'admin' ? 'Адміністратор магазину' : 'Покупець'}
            </div>
          </div>
        </div>
        
        <div className="info-card">
           <div className="icon-box orange"><User size={20} /></div>
           <div>
             <label>Ім'я</label>
             <div className="value">{user.name}</div>
           </div>
        </div>
      </div>

      <h2 className="section-title">Доступ</h2>
      
      <div className={`access-card ${user.role === 'admin' ? 'admin' : 'client'}`}>
        <div className="icon-box"><Key size={20}/></div>
        <div>
          <h3>{user.role === 'admin' ? 'Повний доступ' : 'Базовий доступ'}</h3>
          <p>
            {user.role === 'admin' 
              ? 'Ви маєте права редагувати каталог, керувати товарами та переглядати статистику.' 
              : 'Ви можете переглядати каталог та додавати товари в кошик.'}
          </p>
        </div>
      </div>

      <div className="logout-section">
        <Button variant="outline" onClick={logout}>Вийти з акаунту</Button>
      </div>
    </div>
  );
};