import { motion } from 'motion/react';
import LucideIcon from '../LucideIcon';
import TiltCard from '../TiltCard';

export default function AboutView() {
  const values = [
    {
      title: 'Pristine Standard of Care',
      desc: 'We treat your luxury home and equipment with utmost care. Our technicians wear clean shoe covers, clean up completely post-repair, and respect your family space.',
      icon: 'ShieldCheck',
      color: 'text-slate-900 bg-slate-100'
    },
    {
      title: 'Certified Technical Talent',
      desc: 'We do not hire raw apprentices. Every technician holds recognized diplomas (Vocational Certification) and completes monthly technical training updates for modern HVAC and smart homes.',
      icon: 'Award',
      color: 'text-brand-orange bg-brand-orange/5'
    },
    {
      title: 'Transparent Fixed Invoicing',
      desc: 'No arbitrary pricing. Our diagnoses come with clear, digitized breakdowns. You approve the quote on your screen before we buy parts or touch equipment.',
      icon: 'CheckCircle2',
      color: 'text-emerald-500 bg-emerald-500/5'
    },
    {
      title: 'Unyielding Response Speed',
      desc: 'We know how frustrating it is to wait hours under the Dubai heat. We guarantee arrival within your chosen booking window, backed by instant dispatch systems.',
      icon: 'Clock',
      color: 'text-rose-500 bg-rose-500/5'
    }
  ];

  const certifications = [
    'DEWA Approved & Licensed Electrical Operators',
    'Certified Daikin & O-General Inverter Technicians',
    'Dubai Municipality (DM) Safe Refrigerant Handling Licensed',
    'UAE Approved Technical HVAC Engineering Leaders',
    'OSHA & UAE Safe Site Operations Certified'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div className="w-full bg-slate-50 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* About Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-3.5 py-1.5 bg-brand-orange/10 border border-brand-orange/20 rounded-md text-brand-orange text-xs font-bold tracking-widest uppercase mb-3 font-mono">
            Who We Are
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Setting the Professional Standard for Home Technical Services in the UAE
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
            PAKTECH was founded to address the persistent trust, scheduling, and quality gaps in Dubai’s home repair industry. Based in Dubai, we are a premium service group utilizing certified engineers and strict safety guidelines.
          </p>
        </div>

        {/* Company Story & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-left"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Our Journey: From Local Help to a High-Trust Engineering Group
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
              For years, calling a technician in Dubai meant scrolling through directories, negotiating prices with unverified freelance contractors, and hoping the work lasted more than a week. There was no accountability, no upfront pricing, and no assurance of safety.
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
              We changed that by creating a centralized technical hub. We recruited certified engineers with years of industrial service, built transparent pricing tables, and established rigorous warranty policies. Today, we service thousands of luxury villas and high-rise apartments across Dubai Marina, Downtown, Palm Jumeirah, Jumeirah, and Al Barsha with a 98% satisfaction score.
            </p>
            <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl shrink-0">
                <LucideIcon name="ShieldCheck" className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm md:text-base">Fully Protected & Warranted Works</h4>
                <p className="text-slate-500 text-xs md:text-sm font-sans">Every single wire joint, piping clamp, and AC weld is backed by a rock-solid written warranty.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-2 bg-gradient-to-br from-slate-900 to-brand-orange opacity-15 rounded-3xl blur-xl"></div>
            <img
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800"
              alt="Technicians checking equipment in Dubai"
              className="rounded-2xl w-full object-cover h-[350px] shadow-lg relative z-10 border border-slate-200"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Brand Values Grid */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight mb-2">Our Operating Core Principles</h2>
            <p className="text-slate-500 text-xs md:text-sm">How we ensure premium delivery on every single job callout</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="h-full"
              >
                <TiltCard className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex gap-4 text-left h-full">
                  <div className={`p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center ${val.color}`}>
                    <LucideIcon name={val.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-2">{val.title}</h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans">{val.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Certifications and Licensing */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-950 rounded-3xl p-8 md:p-12 text-white border border-slate-900 relative overflow-hidden text-left"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-brand-orange text-xs font-semibold uppercase tracking-wider font-mono mb-2 block">Safety & Regulation Compliance</span>
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Fully Licensed, Standardized & Regulated
              </h3>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-6 font-sans">
                Electricity, extreme AC pressure, and high-pressure water systems require strict compliance. We do not skip safety steps. Our procedures and equipment adhere to absolute Dubai Municipality and DEWA standards to protect your home’s wiring, structure, and loved ones.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className="p-1 bg-brand-orange/20 rounded text-brand-orange shrink-0">
                      <LucideIcon name="Check" className="w-4 h-4" />
                    </div>
                    <span className="text-xs md:text-sm text-slate-200 font-medium font-sans">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 flex flex-col items-center justify-center text-center space-y-4">
              <div className="p-4 bg-brand-orange/10 rounded-full text-brand-orange">
                <LucideIcon name="ShieldCheck" className="w-12 h-12" />
              </div>
              <h4 className="font-display text-lg font-bold text-white">Trust & Quality Shield</h4>
              <p className="text-slate-400 text-xs leading-relaxed max-w-xs font-sans">
                All electrical diagnostics, plumbing leak tracing, and AC works carry standard insurance and satisfaction guarantee covers.
              </p>
              <div className="font-mono text-[10px] text-slate-500 tracking-widest uppercase">
                PAKTECH-Approved Shield
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
