import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from '../LucideIcon';

interface HowItWorksViewProps {
  onNavigate: (page: string) => void;
}

export default function HowItWorksView({ onNavigate }: HowItWorksViewProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: '1. Instant Booking',
      label: 'Book',
      desc: 'Fill out our clean booking form online or tap our floating WhatsApp link. Specify your preferred time slots, repair type, and Dubai community details in seconds.',
      icon: 'Calendar',
      color: 'border-blue-500 text-blue-500 bg-blue-500/10',
      actionLabel: 'Go to Booking Form',
      actionTarget: 'Book'
    },
    {
      title: '2. Expert Dispatched',
      label: 'Dispatch',
      desc: 'We map your issue to our most certified specialist. A patrol technician is dispatched in our fully loaded mobile service truck, notifying you via text 15 minutes before arrival.',
      icon: 'Compass',
      color: 'border-indigo-500 text-indigo-500 bg-indigo-500/10',
      actionLabel: 'Meet Our Technicians',
      actionTarget: 'Technicians'
    },
    {
      title: '3. Clean Diagnosis',
      label: 'Diagnose',
      desc: 'Our specialist inspects your equipment with advanced diagnostic multimeters/leak testers. You are presented with a clear, itemized digital estimate. Absolutely no hidden fees.',
      icon: 'Gauge',
      color: 'border-amber-500 text-amber-500 bg-amber-500/10',
      actionLabel: 'See Service Catalog',
      actionTarget: 'Services'
    },
    {
      title: '4. Pristine Repair',
      label: 'Repair',
      desc: 'With original, standard spare parts stored inside our patrol truck, we execute the repair immediately. Your space is left entirely clean and vacuumed.',
      icon: 'Wrench',
      color: 'border-emerald-500 text-emerald-500 bg-emerald-500/10',
      actionLabel: 'Explore Services',
      actionTarget: 'Services'
    },
    {
      title: '5. Signed Warranty',
      label: 'Warranty',
      desc: 'Verify the fix with our technician. Pay digitally or via cash/card, and receive an instant electronic invoice in AED. Your service is protected by our transparent warranty policy.',
      icon: 'ShieldCheck',
      color: 'border-rose-500 text-rose-500 bg-rose-500/10',
      actionLabel: 'View Emergency Support',
      actionTarget: 'Emergency'
    }
  ];

  return (
    <div className="w-full bg-slate-50 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-left">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3.5 py-1.5 bg-brand-orange/10 border border-brand-orange/20 rounded-md text-brand-orange text-xs font-bold tracking-widest uppercase mb-3 font-mono">
            How We Operate
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight mb-4 animate-fade-in">
            A Clean, Seamless, Five-Step Process
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            We took the stress out of home maintenance in the UAE. From the moment you log a repair till we hand over the warranty card, our workflow is designed to be completely modern, visual, and highly accountable.
          </p>
        </div>

        {/* 1. HORIZONTAL ANIMATED TIMELINE WITH SCROLL REVEAL */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative mb-16 py-8"
        >
          {/* Timeline background track line */}
          <div className="absolute top-[52px] left-8 right-8 h-1 bg-slate-200 rounded-full hidden md:block"></div>
          
          {/* Animated active track line */}
          <motion.div 
            className="absolute top-[52px] left-8 h-1 bg-brand-orange rounded-full hidden md:block"
            initial={{ width: '0%' }}
            animate={{ width: `${(activeStep / (steps.length - 1)) * 90}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          ></motion.div>

          {/* Timeline Nodes Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
            {steps.map((st, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center text-center group cursor-pointer"
                  onClick={() => setActiveStep(idx)}
                >
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? 'bg-slate-900 border-slate-900 text-white scale-110 shadow-lg shadow-slate-900/10'
                      : isPast
                        ? 'bg-brand-orange border-brand-orange text-slate-950'
                        : 'bg-white border-slate-300 text-slate-500 hover:border-slate-400'
                  }`}>
                    {isPast ? (
                      <LucideIcon name="Check" className="w-5 h-5 text-slate-950" />
                    ) : (
                      <LucideIcon name={st.icon} className="w-5 h-5" />
                    )}
                  </div>
                  
                  <div className="mt-4">
                    <span className={`text-xs font-mono tracking-wider uppercase font-semibold transition-colors duration-300 ${
                      isActive ? 'text-slate-900 font-bold' : 'text-slate-400 group-hover:text-slate-600'
                    }`}>
                      {st.label}
                    </span>
                    <h3 className={`text-sm font-bold mt-1 hidden md:block transition-colors duration-300 ${
                      isActive ? 'text-brand-orange' : 'text-slate-700'
                    }`}>
                      {st.title.split('. ')[1]}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* 2. DETAILED STEP PRESENTATION BLOCK WITH SMOOTH TRANSITION AND SCROLL REVEAL */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-8 md:p-12 max-w-4xl mx-auto"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Left Side: Large visual icon representation */}
              <div className="md:col-span-4 flex justify-center">
                <div className={`p-8 rounded-3xl border-2 flex items-center justify-center h-28 w-28 md:h-36 md:w-36 ${steps[activeStep].color}`}>
                  <LucideIcon name={steps[activeStep].icon} className="w-16 h-16" />
                </div>
              </div>

              {/* Right Side: Copywriting explanations */}
              <div className="md:col-span-8 space-y-4">
                <span className="text-xs font-mono font-bold tracking-wider text-brand-orange uppercase">Active Workflow Stage</span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                  {steps[activeStep].title}
                </h2>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {steps[activeStep].desc}
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    onClick={() => onNavigate(steps[activeStep].actionTarget)}
                    className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs md:text-sm rounded-xl transition-all cursor-pointer flex items-center gap-2 group"
                  >
                    <span>{steps[activeStep].actionLabel}</span>
                    <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  
                  {activeStep < steps.length - 1 && (
                    <button
                      onClick={() => setActiveStep(prev => prev + 1)}
                      className="px-6 py-3 text-slate-600 hover:text-slate-900 font-bold text-xs md:text-sm cursor-pointer"
                    >
                      Next Step Demo &rarr;
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Process Guarantee Badges with Scroll Stagger Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-xs md:text-sm font-medium"
        >
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-brand-orange/10 rounded-lg text-brand-orange">
              <LucideIcon name="ShieldCheck" className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Standardized Pricing</h4>
              <p className="text-slate-500 text-xs mt-0.5">Rates approved prior to executing works.</p>
            </div>
          </div>
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-brand-orange/10 rounded-lg text-brand-orange">
              <LucideIcon name="Award" className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Original Spare Parts</h4>
              <p className="text-slate-500 text-xs mt-0.5">We strictly source genuine OEM components.</p>
            </div>
          </div>
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
              <LucideIcon name="CheckCircle2" className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">No Mess Left Behind</h4>
              <p className="text-slate-500 text-xs mt-0.5">Vans carry vacuum equipment for cleanup.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
