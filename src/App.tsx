/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Preloader } from './components/Preloader';
import { PageTransition } from './components/PageTransition';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { SpicesPage } from './pages/SpicesPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function AppRoutes() {
  const { route } = useApp();

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-beige text-black">
      <Preloader />
      <PageTransition />
      <Navbar />

      <main className="flex-1 w-full">
        {route === '/' && <HomePage />}
        {route === '/menu' && <MenuPage />}
        {route === '/spices' && <SpicesPage />}
        {route === '/contact' && <ContactPage />}
        {route === '/terms' && <LegalPage mode="terms" />}
        {route === '/privacy' && <LegalPage mode="privacy" />}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}
