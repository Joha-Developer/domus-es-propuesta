import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { LenisProvider } from './context/LenisContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProposalToolbar } from './components/ProposalToolbar';
import { ProductLandingTemplate } from './components/ProductLandingTemplate';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const { route, isNotFound, activeLanding, activeInfoPage, activeCategory } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [stickyLandingVisible, setStickyLandingVisible] = useState(false);

  const handleClearFilters = () => {
    setSearchQuery('');
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#FFFFFF] text-[#0E0E10]">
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
        ) : route === '/' || !activeLanding ? (
          <HomePage
            searchQuery={searchQuery}
            onClearFilters={handleClearFilters}
          />
        ) : (
          <ProductLandingTemplate
            config={activeLanding}
            onStickyCtaChange={setStickyLandingVisible}
          />
        )}
      </div>

      <Footer />

      <CartDrawer />
      <ProposalToolbar liftForStickyCta={Boolean(activeLanding) && stickyLandingVisible} />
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
