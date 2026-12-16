import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { LenisProvider } from './context/LenisContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { DepartmentId } from './data/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProposalToolbar } from './components/ProposalToolbar';
import { ProductLandingTemplate } from './components/ProductLandingTemplate';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';

const AppShell: React.FC = () => {
  const { route, activeLanding, activeInfoPage } = useRouter();
  const [activeDepartment, setActiveDepartment] = useState<DepartmentId | 'Todos'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [stickyLandingVisible, setStickyLandingVisible] = useState(false);

  const handleClearFilters = () => {
    setActiveDepartment('Todos');
    setSearchQuery('');
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#FFFFFF] text-[#0E0E10]">
      <Header
        activeDepartment={activeDepartment}
        onSelectDepartment={setActiveDepartment}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex-1">
        {activeInfoPage ? (
          <InfoPage config={activeInfoPage} />
        ) : route === '/' || !activeLanding ? (
          <HomePage
            activeDepartment={activeDepartment}
            onSelectDepartment={setActiveDepartment}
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

      <Footer onSelectDepartment={setActiveDepartment} />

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
