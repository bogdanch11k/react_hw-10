import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Package, ShoppingCart, LayoutGrid, LogIn, LogOut, User } from 'lucide-react';
import { Button } from '../UI/Button'; 
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Header.scss';

export const Header = () => {
  const { user, isAuth, logout, isAdmin } = useAuth();
  const { totalCount } = useCart();

  return (
    <header className="header">
      <div className="container header__content">
        <Link to="/" className="header__logo">
          <Package size={28} color="#d97706" />
          <span>TechSource</span>
        </Link>

        <nav className="header__nav">
          <NavLink to="/products" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutGrid size={18} /> Каталог
          </NavLink>
          
          <NavLink to="/cart" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <ShoppingCart size={18} />
              {totalCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-10px',
                  background: '#ef4444',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 'bold',
                  minWidth: '16px',
                  height: '16px',
                  padding: '0 4px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10
                }}>
                  {totalCount}
                </span>
              )}
            </div>
            <span style={{ marginLeft: '6px' }}>Кошик</span>
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} style={{color: '#fbbf24'}}>
              🛡️ Адмін-панель
            </NavLink>
          )}
        </nav>

        <div className="header__actions">
          {isAuth ? (
            <>
              <Link to="/profile">
                <Button variant="ghost" size="sm">
                  <User size={18} /> Профіль
                </Button>
              </Link>
              
              <div style={{width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)'}}></div>

              <Button variant="ghost" size="sm" onClick={logout} title="Вийти" style={{color: '#ef4444'}}>
                <LogOut size={18}/>
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="primary" size="sm">
                <LogIn size={16}/> Увійти
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};