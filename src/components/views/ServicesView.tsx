import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA, CONTACT_INFO } from '../../data';
import { ServiceCategory, ServiceItem } from '../../types';
import TiltCard from '../TiltCard';
import LucideIcon from '../LucideIcon';

interface ServicesViewProps {
  onNavigate: (page: string, params?: any) => void;
  initialCategory?: ServiceCategory | 'All';
}

export default function ServicesView({ onNavigate, initialCategory = 'All' }: ServicesViewProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const categories: { id: ServiceCategory | 'All'; label: string; icon: string }[] = [
    { id: 'All', label: 'All Services', icon: 'Compass' },
    { id: 'AC', label: 'AC & Cooling', icon: 'Wind' },
    { id: 'Electrical', label: 'Electrical Work', icon: 'Zap' },
    { id: 'Plumbing', label: 'Plumbing', icon: 'Droplet' },
    { id: 'Generator', label: 'Power & Inverters', icon: 'BatteryCharging' },
    { id: 'Appliance', label: 'Home Appliances', icon: 'Server' }
  ];

  const filteredServices = activeCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(service => service.category === activeCategory);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    // Prevent event propagation if nested inside TiltCard click handler
    e.stopPropagation();
    setExpandedCardId(prev => (prev === id ? null : id));
  };

  const getCategoryColor = (cat: ServiceCategory) => {
    switch (cat) {
      case 'AC': return 'text-sky-500 bg-sky-500/10 border-sky-500/20';
      case 'Electrical': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'Plumbing': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'Generator': return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      case 'Appliance': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    }
  };

  return (
    <div className="w-full bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-left">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3.5 py-1.5 bg-brand-orange/10 border border-brand-orange/20 rounded-md text-brand-orange text-xs font-bold tracking-widest uppercase mb-3 font-mono">
            Our Services Catalog
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Transparent Pricing. Professional Results.
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Select a category to view detailed inclusion lists, diagnostic protocols, and standardized starting rates. No surprise hidden charges. Approved estimates prior to executing any repair.
          </p>
        </div>

        {/* Category Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setExpandedCardId(null);
              }}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs md:text-sm font-semibold tracking-wide border transition-all duration-250 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/50'
              }`}
            >
              <LucideIcon name={cat.icon} className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Services Grid with Motion and 3D TiltCards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const isExpanded = expandedCardId === service.id;
              const catColor = getCategoryColor(service.category);
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  key={service.id}
                >
                  <TiltCard className="h-full bg-white rounded-2xl border border-slate-200/80 hover:border-brand-blue/30 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                    {/* Card Media Header */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover brightness-95"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 z-10">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border shadow-sm ${catColor}`}>
                          <LucideIcon name={service.iconName} className="w-3.5 h-3.5" />
                          {service.category}
                        </span>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-900/60 to-transparent p-4 flex items-end">
                        <div className="text-white font-mono text-xs font-semibold">
                          Price Starts: <span className="text-brand-orange font-sans font-bold text-base">AED {service.startingPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-6 flex-grow flex flex-col justify-between text-left">
                      <div>
                        <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6">
                          {service.shortDesc}
                        </p>
                      </div>

                      {/* Expandable inclusions drawer */}
                      <div className="border-t border-slate-100 pt-4 mt-auto">
                        <button
                          onClick={(e) => toggleExpand(service.id, e)}
                          className="flex items-center justify-between w-full text-slate-800 hover:text-brand-orange font-bold text-xs md:text-sm transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'What is Included?'}</span>
                          <LucideIcon
                            name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                            className="w-4 h-4 text-slate-500"
                          />
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-4 pb-2 space-y-3">
                                <p className="text-slate-500 text-xs leading-relaxed italic">
                                  {service.longDesc}
                                </p>
                                <div className="space-y-1.5">
                                  {service.inclusions.map((inc, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                                      <LucideIcon name="Check" className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                                      <span>{inc}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('Book', { preselectedService: service.title });
                        }}
                        className="flex-grow py-3 bg-slate-900 hover:bg-black text-white text-xs md:text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-slate-900/15 cursor-pointer text-center"
                      >
                        Book This Repair
                      </button>
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello%20Home%20Technical%20Services%2C%20I%20want%20to%20book%20the%20"${encodeURIComponent(service.title)}"%20repair.%20Starting%20price%20AED%20${service.startingPrice}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-xl transition-colors cursor-pointer border border-[#25D366]/20"
                        title="Book via WhatsApp"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <LucideIcon name="MessageSquare" className="w-5 h-5 fill-[#25D366]/10" />
                      </a>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
