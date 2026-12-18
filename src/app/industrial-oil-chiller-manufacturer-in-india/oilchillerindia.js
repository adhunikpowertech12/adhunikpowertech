"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  PhoneCall, Mail, ShieldCheck, CheckCircle2, ChevronRight,
  ArrowRight, Download, Star, HelpCircle, Cpu,
  Thermometer, Gauge, Calculator, Layers
} from 'lucide-react';

export default function OilChillerIndia() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  // Interactive Oil Chiller Sizing Calculator State
  const [calcOilType, setCalcOilType] = useState("hydraulic");
  const [calcFlowLpm, setCalcFlowLpm] = useState(30);
  const [calcInletTemp, setCalcInletTemp] = useState(45);
  const [calcOutletTemp, setCalcOutletTemp] = useState(35);
  const [calcSafetyMargin, setCalcSafetyMargin] = useState(20);

  // Keep aligned with the actual file in your /public/ folder
  const REAL_PRODUCT_IMAGE = "/industrial oil chiller manufacturer.webp";

  const MAIN_PRODUCT_URL = "https://www.adhunikpowertech.com/chiller-oil-water-coolant";
  const SUPPORT_URL = "/support-form";

  const oilPresets = {
    hydraulic: { label: "Hydraulic Oil (ISO VG 32–68)", density: 0.87, specificHeat: 2.0 },
    spindle: { label: "Spindle Oil (Low Viscosity)", density: 0.85, specificHeat: 2.05 },
    cutting: { label: "Cutting / Neat Oil", density: 0.88, specificHeat: 1.95 },
    gear: { label: "Gear / Lube Oil", density: 0.89, specificHeat: 1.95 },
    quenching: { label: "Quenching Oil", density: 0.86, specificHeat: 2.0 }
  };

  const selectedOil = oilPresets[calcOilType];
  const deltaT = Math.max(0, Number(calcInletTemp) - Number(calcOutletTemp));
  const rawLoadKw = (Number(calcFlowLpm) * selectedOil.density * selectedOil.specificHeat * deltaT) / 60;
  const designLoadKw = rawLoadKw * (1 + Number(calcSafetyMargin) / 100);
  const designLoadTr = designLoadKw / 3.517;

  const recommendedModel =
    designLoadTr <= 0
      ? null
      : designLoadTr <= 1.5
      ? { model: "AP-OC-1.5TR", capacity: "1.5 TR (~5.2 kW)", pump: "28–36 LPM" }
      : designLoadTr <= 3
      ? { model: "AP-OC-3TR", capacity: "3 TR (~10.5 kW)", pump: "28–36 LPM" }
      : designLoadTr <= 5
      ? { model: "AP-OC-5TR", capacity: "5 TR (~17.5 kW)", pump: "40–60 LPM" }
      : designLoadTr <= 8
      ? { model: "AP-OC-8TR", capacity: "8 TR (~28 kW)", pump: "90–110 LPM" }
      : { model: "Custom (>8 TR)", capacity: `${designLoadTr.toFixed(1)} TR Required`, pump: "Custom Sizing" };

  const products = [
    {
      id: "oc-15tr",
      model: "AP-OC-1.5TR",
      title: "1.5 TR CNC Spindle & Hydraulic Oil Chiller",
      category: "compact",
      capacity: "1.5 TR (~5.2 kW)",
      compressor: "Reciprocating",
      refrigerant: "R-407C",
      amps: "4.5 Amp",
      motor: "1 HP, 1440 RPM, TEFC, IE-2",
      pump: "28 to 36 LPM",
      dimensions: "550 × 550 × 1000 mm",
      oilType: "Spindle / Hydraulic Oil (ISO VG 32–46)",
      idealFor: "CNC Turning Centers, VMCs, Surface & Cylindrical Grinders, EDM Machines"
    },
    {
      id: "oc-3tr",
      model: "AP-OC-3TR",
      title: "3 TR Industrial Hydraulic & Coolant Chiller",
      category: "standard",
      capacity: "3 TR (~10.5 kW)",
      compressor: "Copeland Scroll",
      refrigerant: "R-410A",
      amps: "6.5 Amp",
      motor: "1 HP, 1440 RPM, TEFC, IE-2",
      pump: "28 to 36 LPM",
      dimensions: "750 × 750 × 1200 mm",
      oilType: "Hydraulic / Cutting / Gear Oil",
      idealFor: "Multi-Axis VMCs, Hydraulic Power Packs, Broaching & Honing Machines"
    },
    {
      id: "oc-5tr",
      model: "AP-OC-5TR",
      title: "5 TR Heavy Press & Molding Oil Chiller",
      category: "heavy",
      capacity: "5 TR (~17.5 kW)",
      compressor: "Copeland Scroll",
      refrigerant: "R-410A",
      amps: "12.6 Amp",
      motor: "1 HP, 1440 RPM, TEFC, IE-2",
      pump: "40 to 60 LPM",
      dimensions: "950 × 950 × 1270 mm",
      oilType: "Hydraulic / Lubrication Oil",
      idealFor: "Injection Molding Machines, Die Casting, Hydraulic Presses & Forging Lines"
    },
    {
      id: "oc-8tr",
      model: "AP-OC-8TR",
      title: "8 TR Heavy-Duty Process & Quenching Oil Chiller",
      category: "heavy",
      capacity: "8 TR (~28 kW)",
      compressor: "Copeland Scroll",
      refrigerant: "R-410A",
      amps: "15.5 Amp",
      motor: "3 HP, 1440 RPM, TEFC, IE-2",
      pump: "90 to 110 LPM",
      dimensions: "1050 × 1050 × 1460 mm",
      oilType: "Hydraulic / Quenching / Transformer Oil",
      idealFor: "Large Gearboxes, Induction Furnaces, Heat Treatment & Heavy Extrusion Lines"
    }
  ];

  const industrialHubs = [
    {
      name: "Delhi NCR & Haryana",
      tagline: "Manufacturing & Headquarters Corridor",
      commonApps: "Automotive Stamping Presses, CNC Machining, Injection Molding, Die Casting",
      areas: "Gurugram, IMT Manesar, IMT Bawal, Noida, Ghaziabad, Faridabad"
    },
    {
      name: "Maharashtra & Gujarat",
      tagline: "West India Auto & Engineering Belt",
      commonApps: "Precision Tooling, Hydraulic Power Packs, Forging & Extrusion Machinery",
      areas: "Pune (Chakan, Bhosari), Ahmedabad (Sanand, Changodar), Vadodara, Rajkot"
    },
    {
      name: "South India CNC Hubs",
      tagline: "Machine Tool & Aerospace Corridors",
      commonApps: "High-Speed VMC Spindles, Grinding & Honing Lines, Aerospace Components",
      areas: "Bengaluru (Peenya, Bommasandra), Chennai (Sriperumbudur, Oragadam), Coimbatore, Hyderabad"
    },
    {
      name: "East India Heavy Industry",
      tagline: "Steel, Foundry & Process Clusters",
      commonApps: "Industrial Gearboxes, Rolling Mills, Quenching & Transformer Oil Cooling",
      areas: "Kolkata, Howrah, Durgapur, Jamshedpur, Kalinganagar, Angul"
    }
  ];

  const faqs = [
    {
      q: "Who is a leading industrial oil chiller manufacturer in India?",
      a: "Adhunik Powertech Private Limited (ISO 9001:2015 certified) is an established industrial oil chiller manufacturer based in Gurugram/Bawal supplying pan-India. Standard factory-tested models span 1.5 TR, 3 TR, 5 TR, and 8 TR (with custom higher capacities available) for CNC machines, hydraulic power packs, injection molding, die casting, and lubrication systems."
    },
    {
      q: "Why do CNC and hydraulic machines need a dedicated oil chiller instead of a water chiller or air-oil cooler?",
      a: "Industrial oils (hydraulic, spindle, gear, and cutting oils) have higher viscosity and lower specific heat than water. Air-oil coolers can only bring oil down toward ambient temperature, which causes overheating and thermal drift in peak Indian summers. A dedicated refrigeration-based oil chiller maintains stable oil temperature (typically ±1°C via microprocessor control), preserving oil viscosity, preventing seal damage, and keeping machining tolerances tight."
    },
    {
      q: "What oils and fluids are compatible with Adhunik industrial oil chillers?",
      a: "Our chillers are engineered for hydraulic oil, spindle oil, cutting oil, lubricating oil, gear oil, quenching oil, and transformer oil across machine tools, hydraulic power units, heat treatment setups, and heavy industrial gearboxes."
    },
    {
      q: "Are Adhunik oil chillers built for continuous Indian shop-floor ambients?",
      a: "Yes. Units feature heavy-duty powder-coated Mild Steel cabinets, stainless steel tanks and pumps where fluid contact is critical, tropicalized condensers, and an integrated skid-mounted oil pump with bypass mechanism for continuous industrial duty."
    },
    {
      q: "Do you supply oil chillers and spare parts across India?",
      a: "Yes. From our Gurugram corporate office and manufacturing units in IMT Bawal and Kadipur, we supply oil chillers pan-India with full technical sizing support, factory testing prior to dispatch, and direct OEM after-sales backup."
    }
  ];

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="bg-white text-slate-800 font-sans antialiased">

      {/* 1. HERO SECTION */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          

          <div className="grid lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-semibold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-cyan-600 text-cyan-600" />
                <span>ISO 9001:2015 OEM Manufacturer • Pan-India Supply</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Industrial Oil Chiller Manufacturer in <span className="text-cyan-700">India</span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Protect your CNC spindles, hydraulic power packs, die-casting presses, and heavy gearboxes from oil overheating and viscosity breakdown. Adhunik Powertech manufactures factory-tested, skid-mounted industrial oil chillers (<strong>1.5 TR, 3 TR, 5 TR, 8 TR &amp; custom capacities</strong>) engineered for continuous Indian industrial duty.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <div className="border border-slate-200 rounded-xl p-3 bg-white shadow-xs">
                  <div className="text-lg font-black text-cyan-700">1.5–8 TR+</div>
                  <div className="text-xs text-slate-500 font-medium">Cooling Capacity</div>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 bg-white shadow-xs">
                  <div className="text-lg font-black text-emerald-600">±1°C PID</div>
                  <div className="text-xs text-slate-500 font-medium">Temp. Stability</div>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 bg-white shadow-xs">
                  <div className="text-lg font-black text-slate-900">28–110 LPM</div>
                  <div className="text-xs text-slate-500 font-medium">Hydraulic Gear Pump</div>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 bg-white shadow-xs">
                  <div className="text-lg font-black text-slate-900">Pan-India</div>
                  <div className="text-xs text-slate-500 font-medium">Direct OEM Dispatch</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#calculator"
                  className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  Open Sizing Calculator <Calculator className="w-4 h-4" />
                </a>
                <a
                  href="tel:8287885885"
                  className="bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm px-6 py-3.5 rounded-xl border border-slate-300 shadow-xs transition-all flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-cyan-700" /> +91 82878 85885
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 via-slate-800 to-cyan-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-700 relative overflow-hidden flex flex-col items-center">
              <div className="w-full flex items-center justify-between border-b border-slate-700/80 pb-3 mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">Manufactured by Adhunik Powertech</span>
                  <h3 className="text-base font-bold text-white">Industrial Oil Chiller Unit</h3>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold">
                  Factory Tested
                </span>
              </div>

              <div className="relative w-full max-w-[280px] h-[340px] flex items-center justify-center bg-black/40 rounded-2xl p-4 border border-slate-700/60 shadow-inner">
                <Image
                  src={REAL_PRODUCT_IMAGE}
                  alt="Adhunik Powertech Industrial Hydraulic and Spindle Oil Chiller"
                  width={240}
                  height={320}
                  className="object-contain h-full w-auto drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]"
                  priority
                />
              </div>

              <div className="w-full grid grid-cols-2 gap-2 mt-6 text-[11px] font-medium text-slate-300">
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-800/80 border border-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Subzero Controller</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-800/80 border border-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Brazed Plate Evaporator</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-800/80 border border-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Copeland Scroll / Recip.</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-800/80 border border-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>415V, 50Hz, 3PH Duty</span>
                </div>
              </div>

              <div className="w-full mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>Range: 1.5 TR to 8 TR+</span>
                <Link href={SUPPORT_URL} className="text-cyan-400 font-bold hover:underline flex items-center gap-1">
                  Request CAD / Datasheet <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. ENGINEERING ADVANTAGES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Process Reliability</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Engineered for Continuous Hydraulic, Spindle &amp; Process Oil Cooling
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 hover:border-cyan-400 hover:bg-white transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center mb-4">
                <Thermometer className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Tropicalized Design</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Air-cooled copper-tube, aluminum-fin condensers built for Indian summers, high fluid entry temperatures, and elevated hydraulic oil pressures.
              </p>
            </div>

            <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 hover:border-cyan-400 hover:bg-white transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Gauge className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Consistent Oil Viscosity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Operating range of 10°C to 60°C prevents thermal degradation of hydraulic and lubricating oils, protecting seals, servo valves, and high-speed bearings.
              </p>
            </div>

            <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 hover:border-cyan-400 hover:bg-white transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Subzero Controller</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Digital microprocessor regulation (-40°C to +99°C display range) with automatic cycling and safety interlocks for plug-and-play plant integration.
              </p>
            </div>

            <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 hover:border-cyan-400 hover:bg-white transition-all shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Brazed Plate Evaporator</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-efficiency Brazed Plate Heat-exchanger paired with TEFC IE-2 electric motors and skid-mounted hydraulic gear pumps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FULL TECHNICAL SPECIFICATION MATRIX (Matches ProductGroup Schema) */}
      <section id="specs" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Engineering Datasheet</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Technical Specifications: 1.5 TR to 8 TR Industrial Oil Chillers
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              All standard models operate on 415V, 50Hz, 3-phase power with air-cooled copper-tube, aluminum-fin condensers and Brazed Plate Heat-exchangers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-white uppercase tracking-wider">
                <tr>
                  <th className="p-4">Specification</th>
                  <th className="p-4">AP-OC-1.5TR</th>
                  <th className="p-4">AP-OC-3TR</th>
                  <th className="p-4">AP-OC-5TR</th>
                  <th className="p-4">AP-OC-8TR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Cooling Capacity</td>
                  <td className="p-4 font-semibold text-cyan-800">1.5 TR</td>
                  <td className="p-4 font-semibold text-cyan-800">3 TR</td>
                  <td className="p-4 font-semibold text-cyan-800">5 TR</td>
                  <td className="p-4 font-semibold text-cyan-800">8 TR</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Compressor</td>
                  <td className="p-4">Reciprocating</td>
                  <td className="p-4">Copeland Scroll</td>
                  <td className="p-4">Copeland Scroll</td>
                  <td className="p-4">Copeland Scroll</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Refrigerant</td>
                  <td className="p-4">R-407C</td>
                  <td className="p-4">R-410A</td>
                  <td className="p-4">R-410A</td>
                  <td className="p-4">R-410A</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Power Consumption</td>
                  <td className="p-4">4.5 Amp</td>
                  <td className="p-4">6.5 Amp</td>
                  <td className="p-4">12.6 Amp</td>
                  <td className="p-4">15.5 Amp</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Temperature Controller</td>
                  <td className="p-4" colSpan={4}>Subzero 7510t (-40°C to +99°C) • Operating Range: 10°C to 60°C</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Electric Motor</td>
                  <td className="p-4">1 HP, 1440 RPM, TEFC, IE-2</td>
                  <td className="p-4">1 HP, 1440 RPM, TEFC, IE-2</td>
                  <td className="p-4">1 HP, 1440 RPM, TEFC, IE-2</td>
                  <td className="p-4">3 HP, 1440 RPM, TEFC, IE-2</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Hydraulic Gear Pump</td>
                  <td className="p-4">28 to 36 LPM</td>
                  <td className="p-4">28 to 36 LPM</td>
                  <td className="p-4">40 to 60 LPM</td>
                  <td className="p-4">90 to 110 LPM</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Dimensions (L × W × H)</td>
                  <td className="p-4 font-mono">550 × 550 × 1000 mm</td>
                  <td className="p-4 font-mono">750 × 750 × 1200 mm</td>
                  <td className="p-4 font-mono">950 × 950 × 1270 mm</td>
                  <td className="p-4 font-mono">1050 × 1050 × 1460 mm</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATALOG CARDS */}
      <section id="catalog" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Standard Range</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Industrial Oil Chiller Models
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200 text-xs font-bold">
              {[
                { id: "all", label: "All Capacities" },
                { id: "compact", label: "1.5 TR" },
                { id: "standard", label: "3 TR" },
                { id: "heavy", label: "5 TR – 8 TR" }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg transition-all ${
                    activeCategory === tab.id
                      ? "bg-cyan-700 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-cyan-400 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-md border border-cyan-200">
                      {p.model}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Factory Tested
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                  <div className="text-sm font-black text-cyan-700 mt-0.5">{p.capacity} • {p.refrigerant}</div>

                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    <strong>Applications:</strong> {p.idealFor}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Oil Compatibility:</span>
                      <span className="font-semibold text-slate-800">{p.oilType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Compressor / Power:</span>
                      <span className="font-semibold text-slate-800">{p.compressor} • {p.amps}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Pump Flow / Motor:</span>
                      <span className="font-semibold text-slate-800">{p.pump} • {p.motor.split(',')[0]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Dimensions (L×W×H):</span>
                      <span className="font-semibold text-slate-800 font-mono">{p.dimensions}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={SUPPORT_URL}
                    className="flex-1 bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold py-2.5 rounded-xl text-center shadow-xs transition-all"
                  >
                    Get Quotation
                  </Link>
                  <a
                    href={MAIN_PRODUCT_URL}
                    className="p-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl transition-all"
                    title="View Full Specs"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPARISON TABLE (Captures Decision-Stage Searches) */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Selection Guide</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Refrigerated Oil Chiller vs. Air-Blast Cooler vs. Water Chiller
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-800 uppercase">
                <tr>
                  <th className="p-4 border-b">Criteria</th>
                  <th className="p-4 border-b text-cyan-800 font-extrabold bg-cyan-50/70">Adhunik Oil Chiller</th>
                  <th className="p-4 border-b">Air-Oil Blast Cooler</th>
                  <th className="p-4 border-b">Standard Water Chiller</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Temperature Control in Indian Summer (42–46°C)</td>
                  <td className="p-4 font-semibold text-emerald-700 bg-cyan-50/30">Active cooling below ambient (±1°C PID)</td>
                  <td className="p-4 text-rose-600">Cannot cool below ambient temperature</td>
                  <td className="p-4">Requires separate oil heat exchanger</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">High-Viscosity Oil Handling</td>
                  <td className="p-4 font-semibold text-slate-900 bg-cyan-50/30">Dedicated hydraulic gear pump + bypass</td>
                  <td className="p-4">Pressure drop rises when oil thickens</td>
                  <td className="p-4 text-rose-600">Designed for water, not direct oil flow</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">CNC Spindle Thermal Stability</td>
                  <td className="p-4 font-semibold text-emerald-700 bg-cyan-50/30">Tight tolerance protection across shifts</td>
                  <td className="p-4">Fluctuates with shop-floor temperature</td>
                  <td className="p-4">Indirect loop adds footprint &amp; cost</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE OIL CHILLER SIZING CALCULATOR */}
      <section id="calculator" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-cyan-200 bg-cyan-50/40 rounded-3xl p-6 sm:p-8 shadow-xs">

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-cyan-700 text-white flex items-center justify-center shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Industrial Oil Chiller Sizing Calculator
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Enter your oil flow rate and inlet/outlet temperatures to estimate required cooling capacity and match an Adhunik model.
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Inputs */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Oil Type</label>
                  <select
                    value={calcOilType}
                    onChange={(e) => setCalcOilType(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  >
                    {Object.entries(oilPresets).map(([key, item]) => (
                      <option key={key} value={key}>{item.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Flow Rate (LPM)</label>
                  <input
                    type="number"
                    min="1"
                    value={calcFlowLpm}
                    onChange={(e) => setCalcFlowLpm(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Summer Safety Margin</label>
                  <select
                    value={calcSafetyMargin}
                    onChange={(e) => setCalcSafetyMargin(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  >
                    <option value={15}>15% (Standard)</option>
                    <option value={20}>20% (Peak Indian Summer)</option>
                    <option value={25}>25% (Heavy Duty / High Ambient)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Oil Inlet Temp (°C)</label>
                  <input
                    type="number"
                    value={calcInletTemp}
                    onChange={(e) => setCalcInletTemp(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Outlet Temp (°C)</label>
                  <input
                    type="number"
                    value={calcOutletTemp}
                    onChange={(e) => setCalcOutletTemp(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  />
                </div>
              </div>

              {/* Live Output */}
              <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-700 pb-2.5">
                  <span>ΔT Temperature Drop</span>
                  <span className="font-mono font-bold text-white">{deltaT.toFixed(1)} °C</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">Net Load</div>
                    <div className="text-lg font-extrabold text-white">{rawLoadKw.toFixed(2)} kW</div>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                    <div className="text-[11px] text-slate-400">With {calcSafetyMargin}% Margin</div>
                    <div className="text-lg font-extrabold text-cyan-400">{designLoadTr.toFixed(2)} TR</div>
                  </div>
                </div>

                {recommendedModel ? (
                  <div className="bg-cyan-950/80 border border-cyan-500/40 rounded-xl p-4">
                    <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-bold">
                      Recommended Model
                    </div>
                    <div className="text-xl font-black text-white mt-0.5">{recommendedModel.model}</div>
                    <div className="text-xs text-slate-300 mt-1">
                      {recommendedModel.capacity} • Pump: {recommendedModel.pump}
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-3 text-xs text-amber-200">
                    Set Oil Inlet Temp higher than Target Outlet Temp to calculate cooling load.
                  </div>
                )}

                <Link
                  href={SUPPORT_URL}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  Get Exact Quote for {recommendedModel ? recommendedModel.model : "Your Unit"} <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-[11px] text-slate-400 leading-snug">
                  Estimate based on typical density ({selectedOil.density} kg/L) and specific heat ({selectedOil.specificHeat} kJ/kg·K). Share final machine data for OEM confirmation.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. PAN-INDIA DELIVERY HUBS */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Pan-India Supply</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Supplying Major Industrial &amp; Machine Tool Clusters Across India
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industrialHubs.map((hub, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl p-6 bg-white hover:border-cyan-300 transition-all shadow-xs">
                <h3 className="text-lg font-bold text-slate-900">{hub.name}</h3>
                <div className="text-xs text-cyan-700 font-semibold mb-3">{hub.tagline}</div>
                <div className="space-y-2 text-xs text-slate-600 border-t border-slate-200 pt-3">
                  <div>
                    <strong className="text-slate-800 block mb-0.5">Applications:</strong>
                    {hub.commonApps}
                  </div>
                  <div>
                    <strong className="text-slate-800 block mb-0.5">Key Hubs:</strong>
                    {hub.areas}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERNAL CROSS-SELL: COMPLETE CNC THERMAL PROTECTION */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Need Electrical Cabinet Cooling Too?</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Pair your oil chiller with IP55 closed-loop Panel Air Conditioners (250W–7000W) for complete CNC &amp; VFD protection.
                </p>
              </div>
            </div>
            <Link
              href="/panel-air-conditioners"
              className="shrink-0 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-3 rounded-xl transition-all flex items-center gap-2"
            >
              Explore Panel ACs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="py-16 bg-cyan-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Need an Oil Chiller Sized for Your Machine or Power Pack?
            </h2>
            <p className="text-cyan-100 text-sm leading-relaxed">
              Share your oil type, flow rate, inlet/outlet temperature, and ambient conditions for a quick OEM recommendation and quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href="tel:8287885885"
              className="bg-white hover:bg-slate-100 text-cyan-900 font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-cyan-700" /> Call +91 82878 85885
            </a>
            <Link
              href={SUPPORT_URL}
              className="bg-cyan-900 hover:bg-cyan-950 text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-cyan-700 transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4" /> Request Sizing Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-8 text-center flex items-center justify-center gap-2">
            <HelpCircle className="w-6 h-6 text-cyan-700" /> Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-2xs">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left p-5 font-bold text-sm text-slate-900 flex justify-between items-center transition-colors hover:bg-slate-50"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-cyan-700 transition-transform duration-200 shrink-0 ${openFaq === i ? 'rotate-90' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="p-5 text-xs sm:text-sm text-slate-600 bg-slate-50 border-t border-slate-100 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}