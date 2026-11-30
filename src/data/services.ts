export type ServiceCategory =
  | 'all'
  | 'powertrain'
  | 'undercarriage'
  | 'electrical-climate';

export interface AutoService {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  detailedDescription: string;
  concerns: string[];
  imageUrl: string;
  imageAlt: string;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'powertrain', label: 'Engine & Drivetrain' },
  { id: 'undercarriage', label: 'Brakes, Tires & Ride' },
  { id: 'electrical-climate', label: 'Climate, Electrical & Inspections' },
];

export const SERVICES: AutoService[] = [
  {
    id: 'general-auto-repair',
    index: '01',
    name: 'General Auto Repair',
    category: 'powertrain',
    categoryLabel: 'Mechanical & Routine Care',
    shortDescription:
      'Complete bumper-to-bumper mechanical repairs, belt and hose replacements, and fluid leak resolution for domestic, Asian, and European vehicles.',
    detailedDescription:
      'From unusual noises under the hood to worn belts, cooling system leaks, alternators, and exhaust components, our technicians pinpoint the root issue and perform lasting repairs with OE-grade replacement parts.',
    concerns: [
      'Unfamiliar knocking, rattling, or whining sounds while driving',
      'Fluid spots or puddles forming under your parked vehicle',
      'Overheating temperature gauge or sweet coolant odor',
      'Rough starts, sluggish throttle response, or stalling',
    ],
    imageUrl:
      'https://images.pexels.com/photos/8478259/pexels-photo-8478259.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Technician leaning into an open engine bay performing general mechanical repair in the MotorFoundry workshop',
  },
  {
    id: 'engine-diagnostics',
    index: '02',
    name: 'Engine Diagnostics',
    category: 'powertrain',
    categoryLabel: 'Computer & Sensor Analysis',
    shortDescription:
      'Targeted fault-code scanning, live sensor data analysis, and physical testing to replace guesswork with verified answers.',
    detailedDescription:
      'A warning light is only a starting point. We pair factory-level diagnostic scanners with hands-on mechanical inspection—checking fuel trims, ignition waveforms, compression, and vacuum integrity before recommending any part.',
    concerns: [
      'Steady or flashing Check Engine warning light on the dash',
      'Engine misfires, rough idling, or hesitation under acceleration',
      'Sudden drop in fuel economy without driving changes',
      'Failed emissions readiness or recurring sensor fault codes',
    ],
    imageUrl:
      'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Automotive technician illuminating an engine compartment with an inspection light during engine diagnostics',
  },
  {
    id: 'brake-repair',
    index: '03',
    name: 'Brake Repair',
    category: 'undercarriage',
    categoryLabel: 'Brakes & Stopping Systems',
    shortDescription:
      'Brake pad replacement, rotor resurfacing or replacement, caliper servicing, and hydraulic brake fluid flushes.',
    detailedDescription:
      'Every brake visit starts with precise pad thickness measurements, rotor runout checks, and a full inspection of brake lines, calipers, and ABS sensors so your vehicle stops smoothly and predictably in every condition.',
    concerns: [
      'High-pitched squealing, grinding, or metallic scraping when braking',
      'Steering wheel vibration or pedal pulsation at highway speeds',
      'Soft, spongy, or sinking brake pedal feel',
      'Vehicle pulling to one side during moderate stops',
    ],
    imageUrl:
      'https://images.pexels.com/photos/833320/pexels-photo-833320.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Close-up photograph of a ventilated brake disc rotor and red brake caliper assembly',
  },
  {
    id: 'oil-changes-maintenance',
    index: '04',
    name: 'Oil Changes & Maintenance',
    category: 'powertrain',
    categoryLabel: 'Preventative Maintenance',
    shortDescription:
      'Manufacturer-spec synthetic oil service, OEM filters, fluid top-offs, and multi-point health inspections tailored to your mileage.',
    detailedDescription:
      'Routine oil and filter service protects critical bearings, timing components, and turbochargers. Each service includes manufacturer-grade full-synthetic or blend oil, a new filter, and a clear check of belts, hoses, and fluids.',
    concerns: [
      'Dashboard maintenance reminder or oil change interval reached',
      'Dark, sludgy, or low oil level on the dipstick',
      'Milestone mileage inspection at 30k, 60k, or 90k miles',
      'Preparing your vehicle for seasonal temperature shifts or a road trip',
    ],
    imageUrl:
      'https://images.pexels.com/photos/36281957/pexels-photo-36281957/free-photo-of-mechanic-checking-car-engine-oil-level-in-service-center.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Mechanic servicing and checking engine oil inside a modern automotive service bay',
  },
  {
    id: 'tire-services',
    index: '05',
    name: 'Tire Services',
    category: 'undercarriage',
    categoryLabel: 'Wheels & Traction',
    shortDescription:
      'Precision mounting, digital wheel balancing, tire rotations, flat repairs, and TPMS sensor diagnostics.',
    detailedDescription:
      'Uneven tread wear robs grip and shortens tire life. We inspect tread depth across every shoulder and center rib, patch repairable punctures safely from the inside, balance wheels to eliminate vibration, and reset TPMS sensors.',
    concerns: [
      'Low tire pressure warning light or slow air leak',
      'Steering wheel shimmy or humming noise at 55–70 mph',
      'Visible feathering, cupping, or worn inner tire edges',
      'Seasonal tire changeover or road-hazard puncture inspection',
    ],
    imageUrl:
      'https://images.pexels.com/photos/34357281/pexels-photo-34357281/free-photo-of-stack-of-car-tires-with-alloy-wheel-indoors.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Fresh automotive tires and a machined alloy wheel stacked inside a clean service bay',
  },
  {
    id: 'transmission-repair',
    index: '06',
    name: 'Transmission Repair',
    category: 'powertrain',
    categoryLabel: 'Drivetrain & Shifting',
    shortDescription:
      'Transmission fluid exchanges, shift solenoid diagnostics, clutch servicing, and drivetrain seal repairs.',
    detailedDescription:
      'Smooth power delivery depends on clean fluid pressure and healthy internal clutches and seals. We evaluate automatic, CVT, and manual transmissions thoroughly—checking fluid condition, pan magnets, cooler lines, and electronic shift modules.',
    concerns: [
      'Delayed engagement when shifting into Drive or Reverse',
      'Hard jolts, slipping RPMs, or erratic gear hunting',
      'Burnt-smelling or dark reddish-brown transmission fluid',
      'Transmission warning light or limp-mode behavior',
    ],
    imageUrl:
      'https://images.pexels.com/photos/8985664/pexels-photo-8985664.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Technician carefully assembling precision powertrain and engine mechanical components',
  },
  {
    id: 'battery-testing-replacement',
    index: '07',
    name: 'Battery Testing & Replacement',
    category: 'electrical-climate',
    categoryLabel: 'Starting & Charging Systems',
    shortDescription:
      'Digital load testing, alternator output verification, terminal corrosion cleaning, and proper battery registration.',
    detailedDescription:
      'Modern vehicles rely on stable voltage for every control module. We test battery cold-cranking health, starter draw, and alternator ripple—and on vehicles requiring battery management registration, we code the new unit properly.',
    concerns: [
      'Slow, labored engine cranking on cold mornings',
      'Flickering interior lights or battery charging indicator',
      'Visible white or bluish corrosion buildup on battery posts',
      'Battery over three years old or recent jump-start needed',
    ],
    imageUrl:
      'https://images.pexels.com/photos/37177070/pexels-photo-37177070/free-photo-of-close-up-of-car-battery-in-engine-bay.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Close-up view of a clean automotive battery and positive terminal inside an engine compartment',
  },
  {
    id: 'ac-heating-repair',
    index: '08',
    name: 'AC & Heating Repair',
    category: 'electrical-climate',
    categoryLabel: 'Cabin Climate Control',
    shortDescription:
      'Refrigerant recovery and recharge, UV leak detection, compressor and condenser service, and heater core diagnostics.',
    detailedDescription:
      'Whether your cabin refuses to cool in July or won’t defrost the windshield in January, we test static and operating pressures, inspect blower motors, blend-door actuators, compressors, and thermostat flow to restore dependable climate control.',
    concerns: [
      'Air conditioning blowing warm or room-temperature air',
      'Weak airflow from cabin vents or clicking behind the dashboard',
      'Musty odor when turning on the climate control fan',
      'Heater blowing cold air even when the engine is fully warmed',
    ],
    imageUrl:
      'https://images.pexels.com/photos/3817825/pexels-photo-3817825.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Automotive technician servicing a vehicle compressor assembly on a workshop bench',
  },
  {
    id: 'suspension-steering',
    index: '09',
    name: 'Suspension & Steering',
    category: 'undercarriage',
    categoryLabel: 'Ride Control & Handling',
    shortDescription:
      'Struts, shocks, control arms, ball joints, tie rods, wheel bearings, and power steering rack repairs.',
    detailedDescription:
      'Potholes and everyday wear gradually loosen bushings, struts, and steering joints. We inspect every undercarriage pivot point under load and on the lift so your vehicle tracks straight, corners calmly, and absorbs rough pavement.',
    concerns: [
      'Clunking or popping noises over bumps and speed humps',
      'Excessive body roll, nose-diving, or bouncy ride quality',
      'Loose steering play or vehicle drifting on flat highways',
      'Growling hum that changes pitch when turning left or right',
    ],
    imageUrl:
      'https://images.pexels.com/photos/34277923/pexels-photo-34277923/free-photo-of-close-up-of-car-disc-brake-system.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Detailed view of a vehicle suspension coilover strut, wheel hub, and disc brake assembly',
  },
  {
    id: 'pre-purchase-vehicle-inspections',
    index: '10',
    name: 'Pre-Purchase Vehicle Inspections',
    category: 'electrical-climate',
    categoryLabel: 'Buyer Peace of Mind',
    shortDescription:
      'Comprehensive mechanical, undercarriage, diagnostic scan, and road-test evaluation before you buy a used car.',
    detailedDescription:
      'Before committing to a used vehicle, bring it to our bay for an objective, top-to-bottom inspection. We check for hidden fluid leaks, frame or rust concerns, deferred maintenance, stored diagnostic faults, and upcoming wear items—giving you clear facts to buy with confidence.',
    concerns: [
      'Evaluating a private-party or independent dealer vehicle',
      'Checking for hidden leaks, suspension wear, or past repair signs',
      'Verifying no recently cleared diagnostic trouble codes',
      'Estimating near-term maintenance costs before negotiating price',
    ],
    imageUrl:
      'https://images.pexels.com/photos/33814734/pexels-photo-33814734/free-photo-of-car-repair-and-maintenance-workshop-interior.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Clean modern automotive service bay interior with vehicles positioned for inspection',
  },
  {
    id: 'engine-tuning-calibration',
    index: '11',
    name: 'Engine Tuning & Calibration',
    category: 'powertrain',
    categoryLabel: 'Performance & ECU Calibration',
    shortDescription:
      'Throttle response optimization, air-fuel calibration, spark timing checks, and drivability tuning for smooth, reliable power.',
    detailedDescription:
      'Whether dialing in aftermarket intake and exhaust upgrades or refining factory drivability, our tuning and calibration service pairs wideband air-fuel logging, ignition timing inspection, and live ECU telemetry to sharpen throttle response while keeping engine safety margins intact.',
    concerns: [
      'Sluggish throttle response or flat spots under acceleration',
      'Calibration needed after intake or exhaust upgrades',
      'Rough cold-start idle or uneven power delivery',
      'Checking air-fuel ratios and knock control under load',
    ],
    imageUrl:
      'https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt:
      'Detailed close-up of an open automotive engine bay and intake assembly during tuning calibration',
  },
];

export function filterServicesByCategory(
  services: AutoService[],
  category: ServiceCategory,
): AutoService[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}
