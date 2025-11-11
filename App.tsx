
import React, { useState, useCallback } from 'react';
import { Service, Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PaymentPage from './pages/PaymentPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const handleSelectService = useCallback((service: Service) => {
    setSelectedService(service);
    navigateTo('payment');
  }, [navigateTo]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home navigateTo={navigateTo} onSelectService={handleSelectService} />;
      case 'services':
        return <ServicesPage onSelectService={handleSelectService} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'payment':
        return selectedService ? <PaymentPage service={selectedService} navigateTo={navigateTo} /> : <Home navigateTo={navigateTo} onSelectService={handleSelectService} />;
      default:
        return <Home navigateTo={navigateTo} onSelectService={handleSelectService} />;
    }
  };

  return (
    <div className="bg-light min-h-screen flex flex-col font-sans text-dark">
      <Header navigateTo={navigateTo} currentPage={currentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};

export default App;
