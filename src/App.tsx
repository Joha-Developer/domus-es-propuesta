import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { LenisProvider } from './context/LenisContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductLandingTemplate } from './components/ProductLandingTemplate';
import { CategoryPage } from './pages/CategoryPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const { route, isNotFound, isCatalog, activeLanding, activeInfoPage, activeCategory } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleClearFilters = () => {
    setSearchQuery('');
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF8F4] text-[#1C1917] antialiased">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex-1">
        {isNotFound ? (
          <NotFoundPage setSearchQuery={setSearchQuery} />
        ) : activeInfoPage ? (
          <InfoPage config={activeInfoPage} />
        ) : activeCategory ? (
          <CategoryPage category={activeCategory} />
        ) : isCatalog ? (
          <CatalogPage
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearFilters={handleClearFilters}
          />
        ) : route === '/' || !activeLanding ? (
          <HomePage />
        ) : (
          <ProductLandingTemplate config={activeLanding} />
        )}
      </div>

      <Footer />

      <CartDrawer />
    </div>
  );
};

export function App() {
  return (
    <LenisProvider>
      <RouterProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </RouterProvider>
    </LenisProvider>
  );
}

export default App;
