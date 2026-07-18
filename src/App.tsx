import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Subviews
import HomeView from './components/views/HomeView';
import AboutView from './components/views/AboutView';
import ServicesView from './components/views/ServicesView';
import EmergencyView from './components/views/EmergencyView';
import HowItWorksView from './components/views/HowItWorksView';
import TechniciansView from './components/views/TechniciansView';
import BookServiceView from './components/views/BookServiceView';
import ContactView from './components/views/ContactView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('Home');
  const [routeParams, setRouteParams] = useState<any>(null);

  // Scroll to top of the page when the view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Navigate function with support for optional routing parameters
  const handleNavigate = (pageId: string, params: any = null) => {
    setCurrentPage(pageId);
    setRouteParams(params);
  };

  const renderActiveView = () => {
    switch (currentPage) {
      case 'Home':
        return <HomeView onNavigate={handleNavigate} />;
      case 'About':
        return <AboutView />;
      case 'Services':
        return (
          <ServicesView 
            onNavigate={handleNavigate} 
            initialCategory={routeParams?.category || 'All'} 
          />
        );
      case 'Emergency':
        return <EmergencyView onNavigate={handleNavigate} />;
      case 'HowItWorks':
        return <HowItWorksView onNavigate={handleNavigate} />;
      case 'Technicians':
        return <TechniciansView onNavigate={handleNavigate} />;
      case 'Book':
        return (
          <BookServiceView 
            initialParams={{
              preselectedService: routeParams?.preselectedService,
              requestedTechnician: routeParams?.requestedTechnician
            }} 
          />
        );
      case 'Contact':
        return <ContactView />;
      default:
        return <HomeView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between selection:bg-brand-blue/20">
      {/* 1. STICKY HEADER AND LOGO BRANDING */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 2. DYNAMIC PAGE TRANSTION MOUNT */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. TRUST FOOTER AND SERVICE AREAS SUMMARY */}
      <Footer currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 4. ALWAYS-ACTIVE PULSING WHATSAPP FLOAT BUTTON */}
      <FloatingWhatsApp />
    </div>
  );
}
