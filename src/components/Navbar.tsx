import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO } from '../data';
import LucideIcon from './LucideIcon';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'Home', label: 'Home' },
    { id: 'About', label: 'About Us' },
    { id: 'Services', label: 'Services' },
    { id: 'HowItWorks', label: 'How It Works' },
    { id: 'Technicians', label: 'Our Technicians' },
    { id: 'Book', label: 'Book Service' },
    { id: 'Contact', label: 'Contact' }
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="hidden md:flex h-10 bg-slate-900 text-white items-center justify-between px-6 lg:px-8 text-xs font-medium z-50 relative">
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> 
            24/7 Emergency Dispatch Available
          </span>
          <span className="text-slate-400">Service Areas: Dubai Marina, Palm Jumeirah, Jumeirah, Downtown, Al Barsha, JLT</span>
        </div>
        <div className="flex gap-6">
          <button onClick={() => handleNavClick('HowItWorks')} className="hover:text-brand-orange uppercase tracking-wider text-[10px] font-bold transition-colors cursor-pointer">
            How it Works
          </button>
          <button onClick={() => handleNavClick('Technicians')} className="hover:text-brand-orange uppercase tracking-wider text-[10px] font-bold transition-colors cursor-pointer">
            Verified Technicians
          </button>
        </div>
      </div>

      <nav className={`fixed ${
        scrolled 
          ? 'top-0' 
          : 'top-0 md:top-10'
      } left-0 right-0 z-40 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-slate-200' 
          : 'bg-white py-4 border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Tagline */}
          <div 
            onClick={() => handleNavClick('Home')} 
            className="flex items-center gap-2.5 cursor-pointer select-none text-left"
          >
            <div className="w-9 h-9 bg-brand-orange text-slate-950 rounded flex items-center justify-center font-black text-lg shadow-sm">
              P
            </div>
            <div>
              <span className="font-display text-lg md:text-xl font-black text-slate-900 tracking-tight block leading-none">
                PAKTECH<span className="text-brand-orange font-light italic">AE</span>
              </span>
              <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase block mt-0.5 font-bold">
                Municipality Approved Repairs
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-slate-900 text-white' 
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA Group (Emergency Hot Button + Quick Book callout) */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('Emergency')}
              className={`px-3.5 py-2 border rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer animate-emergency-pulse flex items-center gap-1.5 ${
                currentPage === 'Emergency'
                  ? 'bg-brand-orange border-brand-orange text-slate-950'
                  : 'bg-brand-orange/10 border-brand-orange/40 text-brand-orange hover:bg-brand-orange hover:text-slate-950'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping shrink-0"></span>
              24/7 Emergency
            </button>

            <button
              onClick={() => handleNavClick('Book')}
              className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:shadow-md cursor-pointer"
            >
              Book Now
            </button>

            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full border border-slate-200 transition-colors shadow-sm"
              title="Call Helpline Now"
            >
              <LucideIcon name="Phone" className="w-4 h-4 text-brand-orange" />
            </a>
          </div>

          {/* Mobile Menu Action Switches */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleNavClick('Emergency')}
              className="px-3 py-2 bg-brand-orange text-slate-950 border border-brand-orange/30 rounded-full text-[10px] font-bold uppercase tracking-wider animate-emergency-pulse flex items-center gap-1 cursor-pointer"
            >
              Emergency
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full border border-slate-200 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              <LucideIcon name={mobileMenuOpen ? 'X' : 'Menu'} className="w-5 h-5" />
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Menu Layer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`fixed ${scrolled ? 'top-[60px]' : 'top-[60px] md:top-[100px]'} left-0 right-0 z-35 bg-white border-b border-slate-200 shadow-2xl block lg:hidden overflow-hidden`}
          >
            <div className="px-4 py-6 space-y-2 text-left">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-colors cursor-pointer block ${
                      isActive 
                        ? 'bg-slate-900 text-white' 
                        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <button
                  onClick={() => handleNavClick('Emergency')}
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange/90 text-slate-950 text-xs font-bold rounded-xl tracking-wider uppercase text-center cursor-pointer flex items-center justify-center gap-2"
                >
                  <LucideIcon name="AlertTriangle" className="w-4 h-4 animate-bounce" />
                  24/7 Emergency Dispatch
                </button>
                
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <LucideIcon name="Phone" className="w-4 h-4 text-brand-orange" />
                  Call: {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Spacer to avoid layout shifts */}
      <div className="h-[60px] md:h-[100px]"></div>
    </>
  );
}
