export const BRAND = {
  name: 'MotorFoundry Auto Care',
  shortName: 'MotorFoundry',
  tagline: 'Good Repairs. Clear Answers. Better Drives.',
  phoneDisplay: '(614) 555-0194',
  phoneHref: 'tel:+16145550194',
  email: 'service@motorfoundry-demo.example',
  addressLine1: '1480 Foundry Row, Suite B',
  addressLine2: 'Columbus, OH 43215',
  addressNote: 'Sample Demonstration Address',
  hours: [
    { day: 'Monday – Friday', hours: '7:30 AM – 6:00 PM' },
    { day: 'Saturday', hours: '8:00 AM – 2:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
};

export const HERO_MEDIA = {
  imageUrl:
    'https://images.pexels.com/photos/33814734/pexels-photo-33814734/free-photo-of-car-repair-and-maintenance-workshop-interior.jpeg?auto=compress&cs=tinysrgb&w=1400',
  imageAlt:
    'Clean modern automotive repair workshop interior with organized service bays and vehicles',
};

export interface HeroShowcaseFrame {
  id: string;
  tabLabel: string;
  bayTag: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export const HERO_SHOWCASE_FRAMES: HeroShowcaseFrame[] = [
  {
    id: 'service-bays',
    tabLabel: '01 · Service Floor',
    bayTag: 'Modern Multi-Bay Shop',
    caption: 'Well-lit, organized bays built for methodical inspection and repair.',
    imageUrl:
      'https://images.pexels.com/photos/33814734/pexels-photo-33814734/free-photo-of-car-repair-and-maintenance-workshop-interior.jpeg?auto=compress&cs=tinysrgb&w=1400',
    imageAlt:
      'Clean modern automotive repair workshop interior with organized service bays and vehicles',
  },
  {
    id: 'diagnostics',
    tabLabel: '02 · Diagnostics',
    bayTag: 'Root-Cause Testing',
    caption: 'Live sensor analysis and physical engine verification before replacing parts.',
    imageUrl:
      'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1400',
    imageAlt:
      'Automotive technician illuminating an engine bay with a diagnostic work light',
  },
  {
    id: 'wheel-brake',
    tabLabel: '03 · Brakes & Chassis',
    bayTag: 'Precision Torque & Wear',
    caption: 'Measured rotor runout, pad thickness, and suspension hardware care.',
    imageUrl:
      'https://images.pexels.com/photos/35832746/pexels-photo-35832746/free-photo-of-close-up-view-of-bbs-car-wheel-with-brembo-brakes.jpeg?auto=compress&cs=tinysrgb&w=1400',
    imageAlt:
      'Close-up of an alloy wheel and performance brake caliper inside the workshop',
  },
];

export const TRUST_PILLARS = [
  {
    id: 'transparent',
    title: 'Clear, Written Estimates',
    description:
      'Every recommendation comes with plain-language explanations and an itemized breakdown before any wrench turns.',
    iconName: 'FileCheck2' as const,
  },
  {
    id: 'diagnostics',
    title: 'Root-Cause Diagnostics',
    description:
      'We verify sensor readings, mechanical tolerances, and fluid health rather than swapping parts by trial and error.',
    iconName: 'SearchCheck' as const,
  },
  {
    id: 'workmanship',
    title: 'Dependable Workmanship',
    description:
      'Proper torque specs, clean bay practices, and quality OE-spec components built for everyday American roads.',
    iconName: 'Wrench' as const,
  },
  {
    id: 'customer-care',
    title: 'Respect for Your Time',
    description:
      'Prompt status updates, honest priority ranking between urgent safety repairs and future maintenance, and zero pressure.',
    iconName: 'ShieldCheck' as const,
  },
];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Clear and Transparent Communication',
    description:
      'We walk you through what we found, explain why it matters, and show worn components when requested—no confusing jargon or surprise add-ons.',
  },
  {
    index: '02',
    title: 'Professional Diagnostic Approach',
    description:
      'Modern vehicles are rolling networks of mechanical and electronic systems. We test systematically so you pay once for the right fix.',
  },
  {
    index: '03',
    title: 'Quality-Focused Repairs',
    description:
      'From brake hardware and gaskets to synthetic fluids and suspension bushings, we select parts engineered to match or exceed factory standards.',
  },
  {
    index: '04',
    title: 'Convenient Appointment Requests',
    description:
      'Request your preferred drop-off window online or by phone in minutes, with straightforward scheduling built around your workday.',
  },
  {
    index: '05',
    title: 'Customer-First Service',
    description:
      'We separate immediate safety needs from routine wear items you can plan for later—helping you keep your vehicle reliable without guesswork.',
  },
];

export const WORKSHOP_GALLERY = [
  {
    id: 'bay-lifts',
    title: 'Hydraulic Lift Service Bays',
    caption: 'Full underbody access for exhaust, suspension, drivetrain, and brake work.',
    imageUrl:
      'https://images.pexels.com/photos/32152039/pexels-photo-32152039/free-photo-of-car-maintenance-in-a-modern-auto-repair-shop.jpeg?auto=compress&cs=tinysrgb&w=1400',
    imageAlt: 'Passenger car elevated on a hydraulic lift inside a modern automotive service bay',
  },
  {
    id: 'precision-tools',
    title: 'Calibrated Hand & Diagnostic Tooling',
    caption: 'Dedicated metric, torque, and specialty service tools maintained for accurate work.',
    imageUrl:
      'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Organized wall of precision mechanic wrenches and shop tools',
  },
  {
    id: 'wheel-brake-bay',
    title: 'Wheel, Tire & Brake Station',
    caption: 'Dedicated hub, rotor, caliper, and wheel-assembly inspection work.',
    imageUrl:
      'https://images.pexels.com/photos/20408753/pexels-photo-20408753/free-photo-of-silver-rims-of-sports-car.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Multi-spoke alloy wheel and ventilated disc brake assembly in workshop lighting',
  },
  {
    id: 'electrical-bench',
    title: 'Under-Hood & Electrical Inspection',
    caption: 'Charging, battery load, and wiring diagnostics performed right inside the bay.',
    imageUrl:
      'https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Open car engine bay showing battery terminals and intake assembly during service',
  },
  {
    id: 'service-staging',
    title: 'Vehicle Staging & Check-In',
    caption: 'Protected indoor staging area for pre-inspection check-in and final quality checks.',
    imageUrl:
      'https://images.pexels.com/photos/5158188/pexels-photo-5158188.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Row of passenger cars staged inside a clean concrete garage bay',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Request an Appointment',
    description:
      'Share your vehicle make, model, and what you are noticing online or by phone. We confirm a drop-off time that fits your day.',
  },
  {
    step: '02',
    title: 'Bring Your Vehicle for Inspection',
    description:
      'Our technicians inspect the vehicle, verify fault codes or wear measurements, and send you clear findings and an itemized estimate.',
  },
  {
    step: '03',
    title: 'Get Your Vehicle Serviced',
    description:
      'Once you approve the work, we complete the repair using quality parts, test-verify the fix, and get you back on the road.',
  },
];

export const FAQS = [
  {
    question: 'How do I request a service appointment at MotorFoundry Auto Care?',
    answer:
      'You can submit your vehicle details and preferred service through our online Contact form or call our service desk directly during operating hours. We review your request and follow up to confirm an intake window.',
  },
  {
    question: 'Do I receive an estimate before any repair work begins?',
    answer:
      'Yes. After inspecting your vehicle or completing diagnostics, we provide a clear, itemized written estimate explaining what needs immediate attention and why. No repair proceeds without your explicit approval.',
  },
  {
    question: 'What happens during an Engine Diagnostics visit?',
    answer:
      'Rather than simply reading a code and guessing at a part, we scan all relevant control modules, review live sensor data, and perform physical mechanical or electrical tests to confirm the exact root cause.',
  },
  {
    question: 'Can I bring my car in for routine maintenance even if nothing feels wrong?',
    answer:
      'Absolutely. Regular synthetic oil changes, brake inspections, battery load checks, and tire rotations are the best way to prevent unexpected breakdowns and catch small leaks or wear early.',
  },
  {
    question: 'Do you inspect used vehicles before purchase?',
    answer:
      'Yes. Our Pre-Purchase Vehicle Inspection includes a lift inspection of suspension, brakes, and undercarriage components, fluid condition checks, a diagnostic computer scan, and a road test so you know the true condition before buying.',
  },
  {
    question: 'What types of vehicles do you service?',
    answer:
      'We service most modern domestic, Asian, and European passenger cars, crossovers, SUVs, and light-duty trucks—handling both everyday commuters and enthusiast daily drivers.',
  },
];

export const ABOUT_VALUES = [
  {
    index: '01',
    title: 'Plain-English Answers',
    description:
      'Auto repair feels stressful when nobody explains what is actually happening. We translate technical findings into clear choices you can weigh confidently.',
  },
  {
    index: '02',
    title: 'Measure Before Replacing',
    description:
      'Whether it is brake pad millimeters, battery cold-cranking amps, or fuel-trim data, we rely on measured readings instead of assumptions.',
  },
  {
    index: '03',
    title: 'Clean Shop Discipline',
    description:
      'Organized benches, properly torqued fasteners, protected fenders, and clean engine bays reflect how we treat every customer vehicle.',
  },
  {
    index: '04',
    title: 'Long-Term Vehicle Reliability',
    description:
      'Our goal is not a quick patch—it is helping your vehicle stay safe, predictable, and dependable for every mile ahead.',
  },
];
