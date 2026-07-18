import { ServiceItem, Technician, Testimonial, ServiceArea } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  // AC Category
  {
    id: 'ac-1',
    title: 'AC General Service',
    category: 'AC',
    shortDesc: 'Deep chemical wash and system tune-up for maximum cooling in extreme summer heat.',
    longDesc: 'Our classic premium AC service includes high-pressure jet wash of both indoor and outdoor units, filter sanitization, drain pipe flush to prevent indoor leaks, electrical connection safety inspection, and current draw checking. Crucial for Dubai’s peak summer temperatures.',
    inclusions: [
      'Indoor evaporator coil chemical pressure wash',
      'Outdoor condenser coil blower wash',
      'Filter washing & air sanitization',
      'Drain tray and pipe blockage removal',
      'Operating current (ampere) and gas pressure checking',
      '15-Day Service Warranty'
    ],
    startingPrice: 120,
    iconName: 'Wind',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac-2',
    title: 'AC Gas Charging (Refill)',
    category: 'AC',
    shortDesc: 'Leak detection, vacuuming, and complete refrigerant gas replenishment (R22/R410a).',
    longDesc: 'If your AC has stopped blowing cold air, it might need a gas recharge. We perform professional leak isolation using nitrogen pressure testing, weld leaks, vacuum the lines to remove humidity, and charge with premium refrigerant gas.',
    inclusions: [
      'Comprehensive leak detection & pressure test',
      'Braze-welding of detected leaks',
      'Full system vacuuming to remove moisture',
      'Original R22/R410a gas top-up or full charge',
      'Compressor oil check & electrical inspection',
      '3-Month Gas Leakage Warranty'
    ],
    startingPrice: 150,
    iconName: 'Gauge',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac-3',
    title: 'AC Installation & Relocation',
    category: 'AC',
    shortDesc: 'Professional split AC mounting, insulation wrapping, and copper piping alignment.',
    longDesc: 'Improper installation causes 80% of AC failures. Our certified technicians use high-grade brackets, professional copper pipe insulation, and standard wall drilling to mount your AC securely with perfect leveling.',
    inclusions: [
      'Indoor unit mounting with perfect water leveling',
      'Outdoor unit installation with rubber dampers (vibration pads)',
      'Copper piping insulation & wrapping',
      'Precision core hole drilling (concrete/brick)',
      'Gas purge, connection checking, and startup run',
      '1-Year Installation Leakage Warranty'
    ],
    startingPrice: 350,
    iconName: 'Settings',
    image: 'https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&q=80&w=800'
  },

  // Electrical Category
  {
    id: 'elec-1',
    title: 'Electrical Fault Diagnosis',
    category: 'Electrical',
    shortDesc: 'Trace short circuits, burnt wiring, and phase issues with advanced scanners.',
    longDesc: 'Prevent electrical fires and high DEWA bills. We diagnose trippings, short circuits, phase drops, grounding defects, and glowing switchboards using professional thermal scanners and digital multimeters.',
    inclusions: [
      'Tracing of short circuits and grounding faults',
      'Phase testing and DB load balance scan',
      'Thermal check of circuit breakers & main switches',
      'Burnt socket/wire identification and replacement',
      'Full safety checklist report'
    ],
    startingPrice: 80,
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'elec-2',
    title: 'Distribution Board (DB) Upgrades',
    category: 'Electrical',
    shortDesc: 'Modernize breaker boards, load balancers, and safety switches to DEWA standards.',
    longDesc: 'Protect expensive household appliances. We replace outdated fuse boxes with modern circuit breakers (Schneider/ABB) and install protective over-voltage relays to combat electricity surges.',
    inclusions: [
      'Removal of old fuses and installation of metal DB casing',
      'Installation of RCCB (Residual Current Breaker) for shock protection',
      'Dressing and labeling of indoor circuits',
      'Voltage surge protectors installation',
      'Equal phase distribution for three-phase systems'
    ],
    startingPrice: 300,
    iconName: 'Cpu',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  },

  // Plumbing Category
  {
    id: 'plumb-1',
    title: 'Underground Leak Tracing & Repair',
    category: 'Plumbing',
    shortDesc: 'Acoustic leak locating, thermal imaging and non-destructive pipe repairs.',
    longDesc: 'Damp walls and rising water bills indicate plumbing leaks. We find concealed pipe cracks under marble/tiles using modern tools, minimizing wall breakages and repairing pipes with premium PPR/UPVC joints.',
    inclusions: [
      'Concealed pipe leakage diagnosis',
      'Wall dampness (seepage) inspection',
      'Sectional replacement of cracked PPR/UPVC pipes',
      'Epoxy sealing & tile replacement support',
      'Pressure testing after repair'
    ],
    startingPrice: 100,
    iconName: 'Droplet',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'plumb-2',
    title: 'Water Pump Repair & Rewinding',
    category: 'Plumbing',
    shortDesc: 'Suction pump and pressure booster overhaul and sensor calibration.',
    longDesc: 'Running out of water pressure? We repair local and imported suction pumps, rewind motors with premium copper wire, replace faulty mechanical seals, and install automatic digital flow switches.',
    inclusions: [
      'Mechanical seal and bearing replacement',
      'Motor armature copper rewinding',
      'Automatic digital pressure switch configuration',
      'Impeller cleaning and shaft alignment',
      'Coupling and base plate insulation check'
    ],
    startingPrice: 250,
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&q=80&w=800'
  },

  // Generator & UPS
  {
    id: 'gen-1',
    title: 'Generator Maintenance & Tuning',
    category: 'Generator',
    shortDesc: 'Engine tuning, filter changes, and automatic voltage regulator calibration.',
    longDesc: 'Keep your backup generator ready for critical operation. We service petrol, gas, and diesel generators (1kVA to 150kVA), check gas kits, replace filters, clean spark plugs, and tune the carburetor for optimal fuel consumption.',
    inclusions: [
      'Premium engine oil change (Caltex/Shell)',
      'Air filter cleaning or replacement',
      'Spark plug service & gap calibration',
      'Carburetor and gas solenoid kit cleaning',
      'Tappet adjustment & voltage governor (AVR) tuning',
      'Alternator carbon brushes checking'
    ],
    startingPrice: 250,
    iconName: 'Wrench',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gen-2',
    title: 'Inverter Repair & Battery Testing',
    category: 'Generator',
    shortDesc: 'Inverter board micro-soldering and battery desulfation check.',
    longDesc: 'Frequent backup power or solar inverter failures? We repair home UPS and hybrid solar inverter cards, fix relay switching lag, test battery specific gravity (acid level), clean corroded terminals, and configure correct charging voltages.',
    inclusions: [
      'Motherboard PCB diagnostic & transistor/MOSFET replacement',
      'Relay switching time calibration',
      'Battery specific gravity & voltage load testing',
      'Terminal cleaning & lead spray application',
      'Overcharging & deep discharge safety calibration'
    ],
    startingPrice: 200,
    iconName: 'BatteryCharging',
    image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&q=80&w=800'
  },

  // Appliance Category
  {
    id: 'app-1',
    title: 'Refrigerator & Deep Freezer Fix',
    category: 'Appliance',
    shortDesc: 'Thermostat replacements, cooling gas refills, and inverter board diagnostics.',
    longDesc: 'Is your fridge not freezing or cooling unevenly? We replace faulty thermostats, repair inverter controller boards, replace defrost timers/heaters, and repair sealed compressor leaks.',
    inclusions: [
      'Diagnostic of inverter/non-inverter cooling loop',
      'Thermostat or sensor replacement',
      'Defrost timer, heater, and thermal fuse kit fix',
      'Fan motor and condenser coil cleaning',
      'Gas filter drier replacement & system vacuum charging'
    ],
    startingPrice: 300,
    iconName: 'Server',
    image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'app-2',
    title: 'Washing Machine Repair',
    category: 'Appliance',
    shortDesc: 'Drum replacement, gear box repairs, and digital control panel diagnostics.',
    longDesc: 'We service front-load, top-load, and automatic washing machines (Samsung, Bosch, Siemens, LG). We fix spinner noise, broken drums, faulty water inlet valves, and malfunctioning main digital control cards.',
    inclusions: [
      'Gearbox replacement or bearing refurbishment',
      'Main digital board PCB component repairs',
      'Drain bellows and outlet valve cleaning',
      'Suspension spring & shock absorber replacement',
      'Washing machine cleaning & scale removal'
    ],
    startingPrice: 220,
    iconName: 'Disc',
    image: 'https://images.unsplash.com/photo-1582730147233-ac81124412c7?auto=format&fit=crop&q=80&w=800'
  }
];

export const TECHNICIANS_DATA: Technician[] = [
  {
    id: 'tech-1',
    name: 'Muhammad Bilal',
    specialty: 'Lead HVAC Engineer',
    experienceYears: 12,
    rating: 4.9,
    certifications: [
      'DAE in HVAC Technology',
      'Certified Inverter Specialist (Daikin/O-General)',
      'Dubai Municipality (DM) Certified Refrigerant Handler'
    ],
    bio: 'Bilal has managed commercial chillers and luxury residential VRF systems for over a decade in Dubai. He is the team’s trusted expert for complex inverter PCB board diagnostics.',
    imageUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'tech-2',
    name: 'Kamran Shah',
    specialty: 'Senior Electrical Expert',
    experienceYears: 10,
    rating: 4.8,
    certifications: [
      'DEWA Approved Licensed Electrician',
      'SST Vocational Training Certificate',
      'OSHA Safety Standard Certification'
    ],
    bio: 'Kamran is known for his methodical approach to tracing short circuits in modern Dubai villas. He designs and dresses distribution boards in strict compliance with DEWA electrical regulations.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'tech-3',
    name: 'Sajid Mahmood',
    specialty: 'Master Plumber & Leak Specialist',
    experienceYears: 15,
    rating: 4.9,
    certifications: [
      'City & Guilds Plumbing Level 3',
      'PPR & UPVC Fusion Weld Certified Specialist',
      'High-Pressure Water System & Pump Specialist'
    ],
    bio: 'Sajid is a plumbing veteran in Dubai Marina and Palm Jumeirah. He excels at acoustic and thermal leak detection, saving clients massive refurbishment bills.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'tech-4',
    name: 'Zain-ul-Abideen',
    specialty: 'Backup Power & Smart Home Specialist',
    experienceYears: 8,
    rating: 4.7,
    certifications: [
      'Diploma in Electrical/Electronics',
      'Certified Smart Energy Management Installer',
      'Solar Hybrid System Configuration Certificate'
    ],
    bio: 'Zain is passionate about energy efficiency and automated backup systems. He optimizes hybrid inverters and UPS panels to maximize lithium and lead-acid battery lifetimes.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Dr. Adnan Al-Mansoori',
    location: 'Palm Jumeirah, Dubai',
    rating: 5,
    reviewText: 'My AC stopped blowing cold air during the extreme peak heat of late July on a Sunday afternoon. Bilal arrived in just 30 minutes with a fully equipped van. He diagnosed a blown start capacitor, replaced it with a premium original part, and deep-washed the filters. Outstanding response time and absolute professionalism under high-demand summer heat.',
    serviceReceived: 'AC Repair & Diagnostics',
    date: 'July 2, 2026'
  },
  {
    id: 'test-2',
    clientName: 'Zainab Malik',
    location: 'Downtown Dubai',
    rating: 5,
    reviewText: 'We had constant breaker tripping in our high-floor apartment. Kamran traced the fault to a faulty appliance wiring overload in less than twenty minutes. He rebalanced our entire distribution board to comply with DEWA standards. Safe, reliable, and completely professional setup.',
    serviceReceived: 'DB Box Upgrades & Diagnostics',
    date: 'June 18, 2026'
  },
  {
    id: 'test-3',
    clientName: 'Tariq Masood',
    location: 'Dubai Marina',
    rating: 5,
    reviewText: 'Very pleased with the non-destructive leak tracing. Sajid tracked a damp spot in our kitchen drywall back to a concealed joint using a thermal imaging camera. He only removed one tile to weld the PPR pipe, preserving our luxury flooring. High standard of clean technical work.',
    serviceReceived: 'Leak Tracing & Plumbing',
    date: 'May 30, 2026'
  }
];

export const COVERAGE_AREAS: ServiceArea = {
  city: 'Dubai',
  areas: [
    'Dubai Marina & JBR',
    'Downtown Dubai & Business Bay',
    'Palm Jumeirah & Al Sufouh',
    'Jumeirah (Phases 1-3) & Umm Suqeim',
    'Al Barsha & Barsha Heights',
    'Arabian Ranches & Motor City',
    'Mirdif & Al Warqa',
    'Dubai Hills Estate & Al Quoz',
    'Jumeirah Lakes Towers (JLT)',
    'Sharjah & Ajman (Select Service Clusters)'
  ]
};

export const CONTACT_INFO = {
  phone: '+971 50 123 4567',
  whatsapp: '971501234567', // For click to chat wa.me link
  email: 'info@paktech.ae',
  address: 'Office 104, Al Barsha Business Centre, Al Barsha 1, Dubai, UAE',
  hours: 'Daily 8:00 AM – 10:00 PM (Emergency Summer Callout 24/7)',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115511.23351915904!2d55.1415276!3d25.076324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20Marina%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae'
};
