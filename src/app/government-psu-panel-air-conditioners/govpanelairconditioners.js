// src/app/government-psu-panel-air-conditioners/govpanelairconditioners.js
'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function GovPanelAirConditioners() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phoneNumber: '',
    procurementMode: 'GeM Direct Purchase / L1 Comparison Link',
    enclosureDetails: ''
  });

  const notifyError = (msg = 'Please fill all required details correctly.') =>
    toast.error(msg);
  const notifySuccess = () => toast.success('Inquiry Submitted Successfully!');

  const boqClause = `Supply, installation, testing, and commissioning of Heavy-Duty Industrial Closed-Loop Panel Air Conditioner suitable for 24/7 continuous duty in harsh steel, mining, power, and railway environments. The unit shall maintain enclosure integrity with zero intake of external ambient air into the cabinet. Must be engineered for continuous operation up to +55°C ambient temperature using eco-friendly R-134a refrigerant. Construction shall feature corrosion-resistant powder-coated CRCA / SS304 casing, polyurethane/hydrophilic coated condenser fins to resist industrial sulfurous and acidic vapors, an automatic internal condensate evaporating system (zero external dripping), and a digital microprocessor thermostat integration. Manufacturer must be a Class-I Local Supplier (>50% local content) under Make in India guidelines and certified under ISO 9001:2015.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(boqClause);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Engineer / Officer Name is required';
    }
    if (!formData.organization.trim()) {
      newErrors.organization = 'Plant / Organization Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Official Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid official email address';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone Number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Phone Number must be a valid 10-digit number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      notifyError();
      return;
    }

    setIsSubmitting(true);

    // Configured directly from your active support form
    emailjs
      .sendForm(
        'service_vo5gd7i',
        'template_l7fwlg4',
        formRef.current,
        {
          publicKey: 'l1ClVd3RFtBBP43zB'
        }
      )
      .then(
        () => {
          setIsSubmitting(false);
          setFormSubmitted(true);
          notifySuccess();
        },
        (error) => {
          console.error('EmailJS Error:', error);
          setIsSubmitting(false);
          notifyError('Submission failed. Please email info@adhunikpowertech.com directly.');
        }
      );
  };

  const majorEnterpriseSectors = [
    {
      title: 'Private & PSU Steel Plants',
      subtitle: 'SAIL, Tata Steel, JSW Steel, Jindal Steel & Power (JSPL), AM/NS, RINL',
      tag: '55°C Radiant Heat & Conductive Carbon/Iron Dust',
      badgeBg: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      description:
        'Continuous casting lines, high-speed hot rolling stands, and blast furnace electrical houses face severe radiant heat alongside pervasive iron scale and graphite fines. Conventional cooling methods that intake ambient air lead to rapid filter blockage and internal arc faults.',
      whyHelpful: [
        {
          heading: 'Closed-Loop Internal Recirculation',
          detail: 'Maintains independent cabinet and ambient air loops. The internal hermetic chamber continuously chills dry electrical air without drawing in conductive magnetite and coke particulate that risk bridging circuit boards.'
        },
        {
          heading: 'High-Ambient Rating (+55°C)',
          detail: 'Powered by tropicalized Emerson/Danfoss hermetic reciprocating compressors running R-134a refrigerant, sustaining rated capacity near ladle refining furnaces and mill run-out tables without high-pressure trip-offs.'
        },
        {
          heading: 'Protective Coil Metallurgy',
          detail: 'Polyurethane and hydrophilic anti-corrosion condenser fin coatings shield aluminum matrixes from acidic sulfur dioxide vapors commonly found near coke oven batteries and pickling bays.'
        }
      ],
      keyApplications: 'Blast furnace control pulpits, Continuous Caster (CCM) PLC cabinets, Hot Strip Mill main drive enclosures, and Sinter Plant motor control centers.',
      operationalCoverage: 'Routine supply and operational deployments across primary metallurgical hubs including Jamshedpur, Kalinganagar, Angul, Ballari (Toranagallu), Hazira, Bhilai, Bokaro, and Rourkela.'
    },
    {
      title: 'Thermal & Hydro Power Utilities',
      subtitle: 'NTPC, State Power Generation Corporations (APGENCO, RRVUNL, GSECL, MSPGCL)',
      tag: 'Fly Ash Particulates, High Vibration & 24/7 Boiler Island Heat',
      badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      description:
        'Boiler islands, induced draft fan rooms, and coal handling plants expose motor speed controls and distributed control systems (DCS) to persistent heat and abrasive airborne fly ash.',
      whyHelpful: [
        {
          heading: 'PTC Thermal Vaporization System',
          detail: 'Built-in self-regulating PTC heating mechanisms boil off condensate water internally using compressor discharge warmth, preventing drainage pooling inside high-voltage switchgear environments.'
        },
        {
          heading: 'Abrasive Ash Barrier Filtration',
          detail: 'Multi-layer washable aluminum mesh filters intercept abrasive fly ash particles before they can coat heat exchange surfaces, preserving thermal transfer efficiency.'
        },
        {
          heading: 'Plant DCS Supervisory Interfacing',
          detail: 'Integrated potential-free dry contact outputs deliver immediate telemetry to central control desks for high-temperature alarms, door-open interlocks, and power trips via Modbus RTU.'
        }
      ],
      keyApplications: 'Boiler Feed Pump (BFP) VFD suites, Induced/Forced Draft fan controls, Turbine Governor automation racks, and Coal Handling Plant (CHP) switchrooms.',
      operationalCoverage: 'Active deployment across key utility zones including Singrauli, Korba, Ramagundam, Vindhyachal, Talcher, Rihand, Sipat, Dadri, and Kudgi.'
    },
    {
      title: 'Heavy Mining & Mineral Processing',
      subtitle: 'Coal India Limited (SECL, MCL, BCCL, ECL, CCL, WCL), NMDC, NALCO, HCL, Vedanta',
      tag: 'Open-Cast Mine Dust, Remote Grids & Extreme Mechanical Shock',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      description:
        'Open-pit iron ore mines, coal washeries, and mineral beneficiation plants expose electrical equipment to heavy structural vibration, pervasive ore dust, and unstable feeder lines.',
      whyHelpful: [
        {
          heading: 'Structural Vibration Resistance',
          detail: 'Heavy-gauge powder-coated CRCA and SS304 structural frames paired with reinforced refrigeration piping and elastomeric compressor mountings withstand continuous operational vibration from primary crushers.'
        },
        {
          heading: 'Broad Input Voltage Tolerance',
          detail: 'Electrical control boards are calibrated for remote distribution grids, accommodating voltage swings of 415V ±10% on 3-phase systems and 230V ±10% on single-phase circuits.'
        },
        {
          heading: 'Tool-Free Routine Maintenance',
          detail: 'Front-accessible washable aluminum filters allow plant electricians to clean filter elements on-site using standard compressed air or water rinse without halting cabinet climate control.'
        }
      ],
      keyApplications: 'Primary gyratory crusher MCCs, Rapid Wagon Loading System (RWLS) automation panels, overland conveyor drive cabins, and dragline auxiliary switchrooms.',
      operationalCoverage: 'Field-proven reliability across major mineral belts including Bailadila (Kirandul & Bacheli), Sandur/Donimalai, Dhanbad (Jharia belt), Jharsuguda, Korba, and Singrauli.'
    },
    {
      title: 'Heavy Engineering & Industrial EPC Integration',
      subtitle: 'BHEL (Bhopal, Haridwar, Trichy, Hyderabad), L&T Heavy Engineering, Siemens, ABB',
      tag: 'Precision Automation, Modular Retrofitting & GFR 149 Mandates',
      badgeBg: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      description:
        'Turnkey control panel builders and heavy engineering manufacturers require standardized cooling form factors that integrate cleanly into customer-specified enclosures while complying with public procurement rules.',
      whyHelpful: [
        {
          heading: 'Dimensional Compatibility',
          detail: 'Standard cutout dimensions and hole patterns align with widely deployed enclosure brands (including Rittal, Schneider, and Siemens), simplifying retrofits and new assemblies.'
        },
        {
          heading: 'Class-I Local Supplier Verification',
          detail: 'Manufactured with domestic value addition exceeding 50%, enabling EPC contractors to satisfy Make In India mandates under General Financial Rules (GFR Rule 149).'
        },
        {
          heading: 'Stable Enclosure Setpoints',
          detail: 'Maintains cabinet interior climates between 28°C and 32°C within a tight ±1°C hysteresis band, preventing thermal drift across sensitive microprocessor cards and test automation.'
        }
      ],
      keyApplications: 'Turbine generator auxiliary panels, heavy motor drive testing cells, marine propulsion controls, and turnkey substation packaging.',
      operationalCoverage: 'Integrated into manufacturing and assembly workflows in Bhopal, Haridwar, Tiruchirappalli, Hyderabad, Bengaluru, Vadodara, and Hazira.'
    },
    {
      title: 'Railways, Locomotives & Metro Infrastructure',
      tag: 'Traction Substation Heat, Space Constraints & Trackside Harshness',
      subtitle: 'Indian Railways (CLW, BLW, ICF, RCF), Dedicated Freight Corridor (DFCCIL), DMRC, NCRTC',
      badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      description:
        'Locomotive manufacturing shops, trackside relay rooms, and 25kV traction substations present compact spatial footprints, persistent ambient heat, and airborne metallic dust from wheel-rail friction.',
      whyHelpful: [
        {
          heading: 'Compact Form Factor Options',
          detail: 'Slim Wall-Mount (WMS) and overhead Top-Mount (TMT) designs conserve vital walkway clearances in containerized signaling shelters and locomotive switch bays.'
        },
        {
          heading: 'Aerosolized Oil & Carbon Defense',
          detail: 'Gasket-sealed internal loops prevent trackside lubricant mist and metallic brake dust from settling across IGBT gate drives.'
        },
        {
          heading: 'Automatic Supply Recovery',
          detail: 'Integrated auto-restart logic restores full compressor cooling immediately following grid interruptions without requiring manual field intervention.'
        }
      ],
      keyApplications: '25kV Traction Substation (TSS) control panels, Signaling & Telecom relay huts, locomotive static test bays, and transit auxiliary switchrooms.',
      operationalCoverage: 'Supporting production and network infrastructure in Chittaranjan, Varanasi, Perambur (Chennai), Kapurthala, Raebareli, Mughalsarai, and metro rail networks.'
    },
    {
      title: 'Nuclear Research, Defense & Petrochemical Processing',
      tag: 'Zero Tolerances, Cleanroom Integrity & Extreme Environmental Sealing',
      subtitle: 'BARC, NPCIL, DRDO, AVNL, BEL, ONGC, IOCL, GAIL, HPCL',
      badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      description:
        'Sensitive research instrumentation, coastal petrochemical substations, and defense workshops require stable climate regulation free from moisture carryover or electromagnetic interference.',
      whyHelpful: [
        {
          heading: 'Zero Condensate Carryover Engineering',
          detail: 'Calculated evaporator fin spacing and balanced air velocities prevent microscopic moisture droplets from being swept into sensitive digital telemetry bays.'
        },
        {
          heading: 'Coastal & Chemical Casing Options',
          detail: 'Available in 304 and 316-grade stainless steel housings with treated coils to resist salt-laden maritime air and chemical refinery vapors.'
        },
        {
          heading: 'Low Electromagnetic Signature',
          detail: 'Balanced hermetic drive systems, low-noise backward-curved impellers, and shielded internal wiring prevent electrical noise interference with sensitive telemetry instrumentation.'
        }
      ],
      keyApplications: 'Reactor auxiliary control cabinets, naval defense radar power supplies, refinery motor control rooms, and petrochemical plant DCS racks.',
      operationalCoverage: 'Supplied for high-reliability operations in Trombay, Tarapur, Kalpakkam, Rawatbhata, Kudankulam, Visakhapatnam, Panipat, Jamnagar, and Mathura.'
    }
  ];

  const regionalLogisticsHubs = [
    {
      region: 'Eastern Heavy Industrial Belt',
      states: 'Jharkhand, Odisha, West Bengal, Chhattisgarh',
      description:
        'Continuous logistics support and technical field services covering primary steel plants, iron ore mines, and coal washeries in Jamshedpur, Bokaro, Rourkela, Angul, Kalinganagar, Durgapur, Burnpur, and Bhilai.'
    },
    {
      region: 'Western Manufacturing & Refining Corridor',
      states: 'Gujarat, Maharashtra, Rajasthan, Madhya Pradesh',
      description:
        'Direct factory supply and maintenance coordination for coastal refineries, petrochemical complexes, and heavy engineering facilities across Hazira, Vadodara, Dahej, Jamnagar, Mumbai, Dolvi, Pune, and Kota.'
    },
    {
      region: 'Southern Industrial & Power Complexes',
      states: 'Karnataka, Tamil Nadu, Andhra Pradesh, Telangana',
      description:
        'Engineered enclosure climate systems serving metallurgy, space, defense, and traction manufacturing centers in Ballari (Toranagallu), Visakhapatnam, Chennai, Salem, Hyderabad, and Bengaluru.'
    },
    {
      region: 'Northern Infrastructure & Power Utilities',
      states: 'Delhi NCR, Haryana, Uttar Pradesh, Punjab, Uttarakhand',
      description:
        'Rapid dispatch from Gurugram manufacturing facilities to industrial parks, locomotive workshops, and thermal power projects across Delhi NCR, Panipat, Haridwar, Kanpur, Varanasi, and Kapurthala.'
    }
  ];

  const standardModels = [
    {
      name: 'Wall-Mount Series (WMS)',
      capacities: '250W – 7000W',
      mounting: 'Door / External Side Wall Mount',
      image: '/pac500.webp',
      alt: 'Adhunik Powertech Wall Mount Panel Air Conditioner for Electrical Enclosures',
      badge: 'VFD & MCC Enclosures',
      details: 'Compact depth, front-serviceable washable aluminum mesh filter, digital LED controller, eco-friendly R-134a refrigerant.'
    },
    {
      name: 'Top-Mount Series (TMT)',
      capacities: '250W – 1500W',
      mounting: 'Cabinet Roof Top Mount',
      image: '/pactop.webp',
      alt: 'Adhunik Powertech Top Mount Panel AC for Narrow Switchroom Walk Aisles',
      badge: 'Zero Side-Clearance Fit',
      details: 'Engineered for narrow switchroom walk-aisles where side clearances are tight. Upward heat discharge with internal condensate overflow protection.'
    },
    {
      name: 'Stand-Alone Series (SA)',
      capacities: '1000W – 7000W',
      mounting: 'Floor / Side Heavy Enclosure Suite',
      image: '/pacsa.webp',
      alt: 'Adhunik Stand-Alone Heavy Duty Industrial Panel Air Conditioner for Rolling Mills & Mines',
      badge: 'High CFM Extreme Duty',
      details: 'High-displacement industrial air circulation, optional dual-refrigerant circuit redundancy, and reinforced frame construction for high-vibration plants.'
    }
  ];

  return (
    <>
      <ToastContainer position="top-right" autoClose={4000} />

      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

          <div className="relative max-w-7xl mx-auto space-y-8">
            <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-400">
              <Link href="/panel-air-conditioners" className="hover:text-white transition-colors">
                Panel Air Conditioners
              </Link>
              <span>/</span>
              <span className="text-blue-400 font-medium">Government, Heavy Industry & PSU Solutions</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    GeM Listed OEM • Class-I Local Supplier (&gt;50% MII Content)
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    Heavy Industrial & Public Sector Grade
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  Industrial Panel Air Conditioners for{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
                    Heavy Industries, PSUs & Infrastructure
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                  Prevent high-ambient VFD tripping, flashovers, and control failures across steel plants, power utilities, mining complexes, heavy engineering facilities, and railway installations. Closed-loop cooling engineered for <strong>+55°C ambient temperatures</strong>, conductive dust, fly ash, and continuous 24/7 duty.
                </p>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm max-w-2xl">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">
                    Proven Field Track Record
                  </div>
                  <p className="text-xs text-slate-300 leading-normal">
                    Supplied and operating in heavy-duty public and private sector plants including <strong>SAIL, NMDC, and BARC</strong>. Compliant with GFR Rule 149 for seamless GeM direct purchase and custom technical bidding.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href="#contact-procurement"
                    className="px-6 py-3.5 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all duration-200 shadow-lg shadow-blue-600/30 text-center text-sm"
                  >
                    Request Technical BOQ & GeM Quote
                  </a>
                  <a
                    href="#boq-clause"
                    className="px-6 py-3.5 rounded-lg font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all duration-200 text-center text-sm"
                  >
                    View Copy-Paste Indent Clause
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-sm space-y-4">
                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
                  <Image
                    src="/pac3500.webp"
                    alt="Adhunik Industrial Enclosure Air Conditioner for Heavy Industry and PSUs"
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-contain p-2 hover:scale-105 transition-transform duration-300"
                    priority
                  />
                 
                </div>

                <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3 flex items-center justify-between">
                  <span>Procurement & Technical Baseline</span>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">GeM Listed</span>
                </h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>GeM Listing:</strong> Available for Direct Purchase & custom L1 technical bids under GFR 149.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Make In India:</strong> Class-I Local Supplier with verified &gt;50% domestic content.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>MSME / UDYAM:</strong> Eligible for EMD and tender fee exemptions.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>+55°C Ambient Rating:</strong> Heavy-duty Emerson / Danfoss hermetic compressors (R-134a).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Condensate Safety:</strong> Zero-drip internal thermal vaporizer prevents water pooling near live busbars.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Sector Solutions Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Adhunik Powertech Panel Air Conditioners: Protecting Critical Control Enclosures in Demanding Environments
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Open-air louvers, standard exhaust fans, and comfort air conditioning fail in heavy industrial ambients. Learn how closed-loop climate control solves specific operational risks across major core industries.
            </p>
          </div>

          <div className="space-y-12">
            {majorEnterpriseSectors.map((sector, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${sector.badgeBg}`}>
                        {sector.tag}
                      </span>
                      <span className="text-xs font-mono text-slate-400">Sector 0{idx + 1}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{sector.title}</h3>
                    <p className="text-xs font-semibold text-blue-600 mt-0.5">{sector.subtitle}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 max-w-md">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Typical Enclosure Locations:
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed">{sector.keyApplications}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {sector.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {sector.whyHelpful.map((point, pIdx) => (
                    <div
                      key={pIdx}
                      className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs mb-3">
                          {pIdx + 1}
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 mb-2">{point.heading}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{point.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 bg-slate-50/80 -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 p-5 sm:p-6 rounded-b-2xl">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Operational Experience & Deployments:
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {sector.operationalCoverage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Structured Regional Logistics & Supply Section */}
        <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest font-bold text-blue-400">Supply Network</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 tracking-tight">
                Factory Dispatch to India&apos;s Core Industrial Hubs
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-400">
                Coordinated logistics, dimensional replacements, and engineering support for switchgear enclosures across major public and private infrastructure corridors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {regionalLogisticsHubs.map((hub, hIdx) => (
                <div
                  key={hIdx}
                  className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 hover:border-blue-500/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        {hub.region}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded">
                        Region 0{hIdx + 1}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-blue-300 mb-3">{hub.states}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {hub.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Factory Direct Dispatch</span>
                    <span className="text-emerald-400 font-mono">GeM Verified Supplier</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Model Lineup Section */}
        <section className="bg-slate-100 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest font-bold text-blue-600">Product Range & Form Factors</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">
                Standard Capacity Range (250W – 7000W)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Manufactured with cut-out dimensions compatible with Rittal, Schneider, Siemens, and custom local control enclosures.
              </p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {standardModels.map((mod, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 hover:border-blue-300"
              >
                <div>
                  <div className="relative w-full h-56 bg-gradient-to-b from-slate-100 to-slate-200 border-b border-slate-200 flex items-center justify-center p-4 overflow-hidden group">
                    <Image
                      src={mod.image}
                      alt={mod.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/80 text-white backdrop-blur-sm border border-slate-700">
                      {mod.badge}
                    </span>
                  </div>

                  <div className="bg-slate-900 text-white p-5">
                    <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Form Factor</span>
                    <h3 className="text-lg font-bold mt-1">{mod.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded bg-blue-950 border border-blue-800 text-blue-200 font-bold">
                        {mod.capacities}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3 text-xs text-slate-600">
                    <div>
                      <strong className="text-slate-800 block text-xs uppercase mb-1">Mounting Type:</strong>
                      <p>{mod.mounting}</p>
                    </div>
                    <div>
                      <strong className="text-slate-800 block text-xs uppercase mb-1">Engineering Highlights:</strong>
                      <p className="leading-relaxed">{mod.details}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a
                    href="#contact-procurement"
                    className="w-full block text-center py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white transition-colors shadow-sm"
                  >
                    Request Cutout & GA Drawing
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Copy-Paste GeM BOQ Section */}
      <section id="boq-clause" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-blue-400 font-bold">Indent Requisition Assistance</span>
              <h3 className="text-lg font-bold text-white mt-1">Ready-to-Use Technical BOQ Clause for Plant Electrical Engineers</h3>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md"
            >
              {copied ? '✓ Clause Copied!' : 'Copy Indent Clause'}
            </button>
          </div>
          <p className="text-xs text-slate-400 mb-3">
            Plant maintenance engineers and procurement officers at steel, power, mining, and railway facilities can insert this specification clause directly into internal store indents or GeM custom bid drafts:
          </p>
          <div className="bg-slate-950 p-4 rounded-lg font-mono text-xs text-slate-300 leading-relaxed border border-slate-800 overflow-x-auto select-all">
            {boqClause}
          </div>
        </div>
      </section>

      {/* Lead & GeM Inquiry Form (Connected via Support Form EmailJS Credentials) */}
      <section id="contact-procurement" className="py-16 bg-gradient-to-b from-slate-100 to-slate-200 px-4 sm:px-6 lg:px-8 border-t border-slate-300">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 sm:p-10 border border-slate-300 shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-widest font-bold text-blue-600">Fast Technical Response</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Connect with Our Engineering Desk</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Planning a maintenance replacement or an enclosure retrofit? Contact our engineering team for model sizing assistance, general arrangement drawings, and direct GeM catalogue links.
            </p>
          </div>

          {formSubmitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
              <span className="text-emerald-700 font-bold text-base block mb-1">Inquiry Submitted Successfully</span>
              <p className="text-xs text-emerald-600">
                Our engineering desk will follow up with drawings, product links, and technical sizing data shortly. For urgent inquiries, contact{' '}
                <a href="mailto:info@adhunikpowertech.com" className="text-blue-600 hover:underline">
                  info@adhunikpowertech.com
                </a>{' '}
                or call{' '}
                <a href="tel:+918287885885" className="text-blue-600 hover:underline">
                  +91 8287885885
                </a>.
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Engineer / Officer Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Er. Rajesh Kumar (DGM - Electrical)"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                  required
                />
                {errors.name && <p className="text-red-500 mt-1 text-[11px]">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Organization / Plant Name *</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="e.g., Tata Steel Jamshedpur / JSW Vijayanagar / NTPC"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                  required
                />
                {errors.organization && <p className="text-red-500 mt-1 text-[11px]">{errors.organization}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Official Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@organization.com / corporate email"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                  required
                />
                {errors.email && <p className="text-red-500 mt-1 text-[11px]">{errors.email}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile / Direct Phone *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter 10-digit Phone Number"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                  required
                />
                {errors.phoneNumber && <p className="text-red-500 mt-1 text-[11px]">{errors.phoneNumber}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">Procurement Mode / Inquiry Type</label>
                <select
                  name="procurementMode"
                  value={formData.procurementMode}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                >
                  <option value="GeM Direct Purchase / L1 Comparison Link">GeM Direct Purchase / L1 Comparison Link</option>
                  <option value="E-Tender Indent Specification Drafting (CPPP / IREPS / mjunction)">E-Tender Indent Specification Drafting (CPPP / IREPS / mjunction)</option>
                  <option value="Private Steel / Cement Plant Direct Procurement">Private Steel / Cement Plant Direct Procurement</option>
                  <option value="Maintenance Replacement Unit (Immediate Stock)">Maintenance Replacement Unit (Immediate Stock)</option>
                  <option value="Turnkey OEM / EPC Contractor Integration">Turnkey OEM / EPC Contractor Integration</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">Enclosure Dimensions & Operating Parameters</label>
                <textarea
                  name="enclosureDetails"
                  rows="3"
                  value={formData.enclosureDetails}
                  onChange={handleChange}
                  placeholder="Specify cabinet dimensions (H x W x D mm), internal VFD/drive heat dissipation, plant shop environment (e.g., Blast Furnace, Hot Strip Mill, CHP, Locomotive Shed, Crusher House), and estimated quantity."
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                ></textarea>
              </div>

              {/* Hidden message field that bundles all inquiry details for the EmailJS template */}
              <input
                type="hidden"
                name="message"
                value={`[GOVERNMENT & PSU PANEL AC INQUIRY]\nOrganization/Plant: ${formData.organization}\nProcurement Mode: ${formData.procurementMode}\nPhone: ${formData.phoneNumber}\nParameters & Dimensions: ${formData.enclosureDetails || 'None specified'}`}
              />

              <div className="sm:col-span-2 mt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-lg font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30 text-sm uppercase tracking-wider disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending Request...' : 'Submit Inquiry to Engineering Desk'}
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <div>Corporate Office: 102, Tower 1, DLF Corporate Greens, Sector-74A, Gurugram, Haryana</div>
            <div>Direct Desk: info@adhunikpowertech.com</div>
          </div>
        </div>
      </section>
    </div>
  </>
  );
}