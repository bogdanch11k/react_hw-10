import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export const Layout = () => {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};