import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO, COVERAGE_AREAS } from '../../data';
import LucideIcon from '../LucideIcon';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <div className="w-full bg-slate-50 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-left">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3.5 py-1.5 bg-brand-orange/10 border border-brand-orange/20 rounded-md text-brand-orange text-xs font-bold tracking-widest uppercase mb-3 font-mono">
            Get In Touch
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight mb-4">
            We are Standing By to Help
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Have questions about pricing, need a corporate service contract, or want to check technician availability? Send us an inquiry or call our primary dispatch helpdesk directly.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Direct Contact Stats & Coverage Areas */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            
            {/* Contact details card */}
            <div className="bg-slate-950 text-white rounded-3xl p-8 border border-slate-900 shadow-xl space-y-6">
              <h3 className="font-display text-xl font-bold text-white border-b border-slate-900 pb-4">
                Dispatch Helpdesk
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-brand-orange/15 rounded-lg text-brand-orange shrink-0">
                    <LucideIcon name="Phone" className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">Call Hotline</h5>
                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-white hover:text-brand-orange font-bold text-sm md:text-base transition-colors">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-[#25D366]/20 rounded-lg text-[#25D366] shrink-0">
                    <LucideIcon name="MessageSquare" className="w-5 h-5 fill-[#25D366]/10" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">WhatsApp Dispatch</h5>
                    <a 
                      href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20PAKTECH%2C%20I%20have%20an%20inquiry.`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[#25D366] hover:underline font-bold text-sm md:text-base"
                    >
                      Click to Chat On WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-brand-orange/20 rounded-lg text-brand-orange shrink-0">
                    <LucideIcon name="Mail" className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">Support Email</h5>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:text-brand-orange font-semibold text-sm md:text-base transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-slate-900 rounded-lg text-slate-400 shrink-0">
                    <LucideIcon name="Clock" className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">Operation Slots</h5>
                    <p className="text-slate-200 text-xs md:text-sm leading-relaxed">
                      {CONTACT_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-slate-900 rounded-lg text-slate-400 shrink-0">
                    <LucideIcon name="MapPin" className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">Corporate Hub</h5>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage sectors list */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
                <LucideIcon name="Building" className="w-6 h-6 text-brand-orange" />
                <h4 className="font-display text-lg font-bold text-slate-900">
                  Active Coverage Communities
                </h4>
              </div>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 font-sans">
                We strictly serve the following areas in <span className="font-bold text-slate-800">{COVERAGE_AREAS.city}</span>, ensuring our emergency patrol vans are always under the 30-minute travel threshold:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-slate-700 font-semibold">
                {COVERAGE_AREAS.areas.map((area, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="p-0.5 bg-emerald-100 text-emerald-600 rounded">
                      <LucideIcon name="Check" className="w-3 h-3" />
                    </div>
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Inquiry Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="contact-form-key"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 md:p-10"
                >
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                    Send an Instant Inquiry
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm mb-6">
                    Our team answers digital forms within 1 hour during active operating times.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Hamdan Al-Maktoum"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider mb-2">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. +971 50 123 4567"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider mb-2">
                        Inquiry Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-colors"
                      >
                        <option value="General">General Inquiry / Pricing Question</option>
                        <option value="Corporate">Commercial / Corporate Maintenance Contract</option>
                        <option value="Feedback">Customer Feedback / Warranty Claim</option>
                        <option value="Careers">Join Our Technical Team</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider mb-2">
                        Detailed Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Write details about your equipment requirements or questions here."
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-colors animate-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition-all text-sm md:text-base flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? 'Submitting your message...' : 'Submit Inquiry'}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="contact-success-key"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 md:p-12 text-center space-y-6"
                >
                  <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center shadow-inner">
                    <LucideIcon name="CheckCircle2" className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-emerald-500 tracking-wider font-mono uppercase">Inquiry Received</span>
                    <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-slate-600 text-sm max-w-sm mx-auto font-sans">
                      Thank you for contacting us. A client support specialist will review your inquiry and follow up with you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

        {/* Full-width interactive map section */}
        <section className="bg-white rounded-3xl border border-slate-200/85 overflow-hidden shadow-lg p-3">
          <div className="p-4 border-b border-slate-100 text-left">
            <h4 className="font-display font-bold text-slate-900 flex items-center gap-2">
              <LucideIcon name="MapPin" className="text-brand-orange w-5 h-5" />
              Sheikh Zayed Road Dispatch Base Map Coverage Area
            </h4>
          </div>
          <div className="h-[350px] md:h-[450px] w-full rounded-2xl overflow-hidden">
            <iframe
              src={CONTACT_INFO.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PAKTECH Dispatch Hub Location, Sheikh Zayed Road, Dubai"
            ></iframe>
          </div>
        </section>

      </div>
    </div>
  );
}
