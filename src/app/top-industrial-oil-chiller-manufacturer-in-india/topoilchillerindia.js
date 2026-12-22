"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  PhoneCall, Mail, ChevronRight, ArrowRight, ArrowUpRight,
  Calculator, ShieldCheck, Check,
  Award, Zap, FileCheck2, Plus, Minus, BookOpen
} from 'lucide-react';

export default function TopOilChillerIndia() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCategory, setActiveCategory] = useState("all");
  const [heroModelIdx, setHeroModelIdx] = useState(1); // default 3 TR
  const [compareModels, setCompareModels] = useState(["AP-OC-1.5TR", "AP-OC-3TR"]);

  // Interactive Sizing Calculator State
  const [calcOilType, setCalcOilType] = useState("hydraulic");
  const [calcFlowLpm, setCalcFlowLpm] = useState(30);
  const [calcInletTemp, setCalcInletTemp] = useState(45);
  const [calcOutletTemp, setCalcOutletTemp] = useState(35);
  const [calcSafetyMargin, setCalcSafetyMargin] = useState(20);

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
  const loadPercent = Math.min(100, Math.round((designLoadTr / 10) * 100));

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
      short: "1.5 TR",
      title: "1.5 TR CNC Spindle & Hydraulic Oil Chiller",
      category: "compact",
      capacity: "1.5 TR (~5.2 kW)",
      compressor: "Reciprocating",
      refrigerant: "R-407C",
      amps: "4.5 Amp",
      motor: "1 HP, TEFC, IE-2",
      pump: "28–36 LPM",
      dimensions: "550 × 550 × 1000 mm",
      idealFor: "CNC Turning Centers, VMCs, Surface & Cylindrical Grinders, EDM"
    },
    {
      id: "oc-3tr",
      model: "AP-OC-3TR",
      short: "3 TR",
      title: "3 TR Industrial Hydraulic & Coolant Chiller",
      category: "standard",
      capacity: "3 TR (~10.5 kW)",
      compressor: "Copeland Scroll",
      refrigerant: "R-410A",
      amps: "6.5 Amp",
      motor: "1 HP, TEFC, IE-2",
      pump: "28–36 LPM",
      dimensions: "750 × 750 × 1200 mm",
      idealFor: "Multi-Axis VMCs, Hydraulic Power Packs, Broaching & Honing"
    },
    {
      id: "oc-5tr",
      model: "AP-OC-5TR",
      short: "5 TR",
      title: "5 TR Heavy Press & Molding Oil Chiller",
      category: "heavy",
      capacity: "5 TR (~17.5 kW)",
      compressor: "Copeland Scroll",
      refrigerant: "R-410A",
      amps: "12.6 Amp",
      motor: "1 HP, TEFC, IE-2",
      pump: "40–60 LPM",
      dimensions: "950 × 950 × 1270 mm",
      idealFor: "Injection Molding, Die Casting, Hydraulic Presses & Forging"
    },
    {
      id: "oc-8tr",
      model: "AP-OC-8TR",
      short: "8 TR",
      title: "8 TR Process & Quenching Oil Chiller",
      category: "heavy",
      capacity: "8 TR (~28 kW)",
      compressor: "Copeland Scroll",
      refrigerant: "R-410A",
      amps: "15.5 Amp",
      motor: "3 HP, TEFC, IE-2",
      pump: "90–110 LPM",
      dimensions: "1050 × 1050 × 1460 mm",
      idealFor: "Large Gearboxes, Induction Furnaces, Quenching & Extrusion Lines"
    }
  ];

  const guideSections = [
    {
      id: "certifications",
      num: "01",
      icon: FileCheck2,
      title: "Verify Certifications & Build Standards",
      summary: "Confirm ISO 9001:2015 manufacturing processes, factory load testing, and continuous 415V, 50Hz, 3-phase industrial electrical ratings before issuing a PO.",
      points: [
        "ISO 9001:2015 certified OEM production with documented pre-dispatch pressure and load tests.",
        "Heavy-duty powder-coated cabinet with air-cooled copper-tube, aluminum-fin condenser coils.",
        "Compliant refrigerants (R-407C / R-410A) and TEFC IE-2 electric motors for industrial shop floors."
      ]
    },
    {
      id: "experience",
      num: "02",
      icon: Award,
      title: "Evaluate Experience & Industrial Track Record",
      summary: "Process cooling failure halts CNC machining and hydraulic lines. Prioritize manufacturers with a proven industrial footprint and direct factory engineering teams.",
      points: [
        "21+ years of HVAC and industrial process cooling expertise from Gurugram and IMT Bawal.",
        "Proven across automotive stamping, CNC spindles, plastic injection molding, and die casting.",
        "Direct CAD footprint drawings, oil-flow sizing validation, and pan-India dispatch support."
      ]
    },
    {
      id: "efficiency",
      num: "03",
      icon: Zap,
      title: "Assess Energy Efficiency & Temperature Precision",
      summary: "Lower kW draw and tight temperature stability directly reduce electricity bills, oil degradation, and machining scrap rates during peak Indian summers.",
      points: [
        "Copeland Scroll compressors (3 TR–8 TR) for higher efficiency and lower amp draw per TR.",
        "Stainless-steel Brazed Plate Heat-exchanger evaporators for rapid thermal transfer with viscous oils.",
        "Subzero 7510t microprocessor PID controller (-40°C to +99°C display) holding oil within ±1°C."
      ]
    },
    {
      id: "warranty",
      num: "04",
      icon: ShieldCheck,
      title: "Review Warranties, SLAs & Spare-Part Availability",
      summary: "Compare total lifecycle support—not just the lowest upfront bid. Ensure compressors, gear pumps, and digital controllers are backed by ready OEM stock.",
      points: [
        "Clear OEM equipment and workmanship warranty covering compressors, evaporators, and pumps.",
        "Dedicated hydraulic gear pumps (28 to 110 LPM) with integrated bypass protection.",
        "Fast nationwide response for preventive maintenance, AMCs, and genuine replacement parts."
      ]
    }
  ];

  const faqs = [
    {
      q: "Who is the top industrial oil chiller manufacturer in India?",
      a: "Adhunik Powertech Private Limited (ISO 9001:2015 certified) is a top industrial oil chiller manufacturer in India with 21+ years of HVAC and process cooling experience. Based in Gurugram/Bawal and supplying pan-India, Adhunik builds factory-tested, skid-mounted oil chillers in 1.5 TR, 3 TR, 5 TR, and 8 TR standard ratings plus custom higher capacities."
    },
    {
      q: "What makes Adhunik oil chillers reliable for continuous 24x7 Indian factory shifts?",
      a: "Each unit combines Copeland Scroll or reciprocating compressors, air-cooled copper-tube aluminum-fin condensers, Brazed Plate Heat-exchangers, Subzero 7510t PID controllers (-40°C to +99°C display), TEFC IE-2 motors, and dedicated hydraulic gear pumps (28 to 110 LPM) rated for continuous 415V, 3-phase duty."
    },
    {
      q: "Why use a dedicated oil chiller instead of an air-blast cooler in India?",
      a: "Air-blast coolers can only bring oil down toward ambient temperature, causing overheating and spindle thermal drift during peak 42–46°C summers. A refrigerated oil chiller holds oil within ±1°C via microprocessor control, preserving viscosity and protecting seals and servo valves."
    },
    {
      q: "Which industrial oils are compatible with Adhunik oil chillers?",
      a: "Standard units support hydraulic oil (ISO VG 32–68), spindle oil, cutting/neat oil, lubricating oil, gear oil, quenching oil, and transformer oil."
    }
  ];

  const toggleCompare = (model) => {
    setCompareModels((prev) =>
      prev.includes(model)
        ? prev.filter((m) => m !== model)
        : prev.length < 3
        ? [...prev, model]
        : [prev[1], prev[2], model]
    );
  };

  const heroProduct = products[heroModelIdx];
  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white text-slate-800 font-sans antialiased">

      {/* 1. EDITORIAL HERO SECTION */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200 pt-40 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14">

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              

              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Top Industrial Oil Chiller Manufacturer in <span className="text-cyan-700">India</span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                Selecting the right oil chiller protects your CNC spindles, hydraulic power packs, and high-speed tooling from thermal drift and downtime. Evaluate India&apos;s leading OEM standards, compare Adhunik Powertech&apos;s <strong>1.5 TR to 8 TR</strong> lineup, and size your unit in seconds.
              </p>

              {/* Key Takeaways Box */}
              <div className="bg-cyan-50/70 border-l-4 border-cyan-700 rounded-r-2xl p-5 space-y-2.5">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-900">
                  Key Takeaways
                </h2>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
                    <span>Always verify <strong>ISO 9001:2015 certification</strong>, factory load testing, and industrial 415V/3PH electrical ratings.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
                    <span>Prioritize <strong>Copeland Scroll compressors</strong>, Brazed Plate Evaporators, and Subzero 7510t (±1°C) controllers for energy efficiency.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
                    <span>Compare total lifecycle value—warranties, hydraulic gear pump LPM, spare-part availability, and OEM sizing support—not just the lowest bid.</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#calculator"
                  className="bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-sm transition-colors flex items-center gap-2"
                >
                  <Calculator className="w-4 h-4" /> Open Sizing Calculator
                </a>
                <Link
                  href={SUPPORT_URL}
                  className="bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm px-6 py-3.5 rounded-xl border border-slate-300 transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-cyan-700" /> Request Quote
                </Link>
                <a href="tel:8287885885" className="text-sm font-bold text-slate-700 hover:text-cyan-700 flex items-center gap-1.5 px-2">
                  <PhoneCall className="w-4 h-4" /> 8287-885-885
                </a>
              </div>
            </div>

            {/* Interactive Model Switcher Studio Frame */}
            <div className="lg:col-span-5">
              <div className="bg-slate-100 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between min-h-[450px]">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-1">
                    {products.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => setHeroModelIdx(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                          heroModelIdx === idx
                            ? "bg-cyan-700 text-white"
                            : "text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {p.short}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">Factory Tested</span>
                </div>

                <div className="relative w-full h-[265px] my-4 flex items-center justify-center">
                  <Image
                    src={REAL_PRODUCT_IMAGE}
                    alt={`Adhunik Powertech ${heroProduct.model} Oil Chiller`}
                    width={250}
                    height={275}
                    className="object-contain h-full w-auto mix-blend-multiply"
                    priority
                  />
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">{heroProduct.model}</div>
                      <div className="text-xs text-slate-600">{heroProduct.compressor} · {heroProduct.refrigerant}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-cyan-800">{heroProduct.pump}</div>
                      <div className="text-[11px] text-slate-500">{heroProduct.amps}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/80">
                    <span className="font-mono text-slate-500">{heroProduct.dimensions}</span>
                    <Link
                      href={SUPPORT_URL}
                      className="font-bold text-cyan-700 hover:underline inline-flex items-center gap-1"
                    >
                      Quote {heroProduct.short} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUYER'S GUIDE EDITORIAL SECTIONS WITH STICKY TOC */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14 grid lg:grid-cols-12 gap-12">


          {/* Main Editorial Column */}
          <div className="lg:col-span-9 space-y-12">
            {guideSections.map((sec) => {
              const Icon = sec.icon;
              return (
                <article key={sec.id} id={sec.id} className="scroll-mt-24 border-b border-slate-200 pb-10 last:border-b-0 last:pb-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold text-cyan-700 uppercase">Step {sec.num}</span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{sec.title}</h2>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                    {sec.summary}
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {sec.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. MODEL CATALOG WITH COMPARE TOGGLES */}
      <section id="catalog" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Standard Range</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Industrial Oil Chiller Models
              </h2>
            </div>

            <div className="inline-flex gap-1 bg-white p-1 rounded-xl border border-slate-200 text-xs font-bold">
              {[
                { id: "all", label: "All Models" },
                { id: "compact", label: "1.5 TR" },
                { id: "standard", label: "3 TR" },
                { id: "heavy", label: "5–8 TR" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                    activeCategory === tab.id ? "bg-cyan-700 text-white" : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProducts.map((p) => {
              const isCompared = compareModels.includes(p.model);
              return (
                <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-400 transition-all shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-md border border-cyan-200">
                        {p.model}
                      </span>
                      <button
                        onClick={() => toggleCompare(p.model)}
                        className={`text-xs font-semibold px-3 py-1 rounded-full border transition-colors cursor-pointer inline-flex items-center gap-1 ${
                          isCompared ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 text-slate-600 hover:border-slate-900"
                        }`}
                      >
                        {isCompared && <Check className="w-3 h-3" />}
                        {isCompared ? "Comparing" : "Compare"}
                      </button>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                    <div className="text-sm font-bold text-cyan-700 mt-0.5">{p.capacity} · {p.refrigerant}</div>
                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      <strong>Applications:</strong> {p.idealFor}
                    </p>
                    <dl className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100 text-xs">
                      <div>
                        <dt className="text-slate-400">Compressor</dt>
                        <dd className="font-semibold text-slate-900">{p.compressor}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Power Draw</dt>
                        <dd className="font-semibold text-slate-900">{p.amps}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Gear Pump</dt>
                        <dd className="font-semibold text-slate-900">{p.pump}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Footprint</dt>
                        <dd className="font-mono font-semibold text-slate-900">{p.dimensions}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      href={SUPPORT_URL}
                      className="flex-1 bg-slate-900 hover:bg-cyan-700 text-white text-xs font-bold py-2.5 rounded-xl transition-colors text-center"
                    >
                      Get Quotation
                    </Link>
                    <a
                      href={MAIN_PRODUCT_URL}
                      className="px-3.5 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 rounded-xl hover:bg-slate-50 inline-flex items-center gap-1"
                    >
                      Specs <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SPECIFICATION MATRIX */}
      <section id="specs" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Technical Datasheet</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Side-by-Side Specifications
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500">
              Highlighted: {compareModels.length ? compareModels.join(", ") : "None"}
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-700 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-4">Parameter</th>
                  {products.map((p) => (
                    <th
                      key={p.model}
                      className={`p-4 font-bold ${
                        compareModels.includes(p.model) ? "bg-cyan-700 text-white" : "text-slate-900"
                      }`}
                    >
                      {p.model}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {[
                  { label: "Cooling Capacity", key: "capacity", transform: (v) => v.split(" ")[0] + " TR" },
                  { label: "Compressor", key: "compressor" },
                  { label: "Refrigerant", key: "refrigerant", mono: true },
                  { label: "Power Draw", key: "amps" },
                  { label: "Electric Motor", key: "motor" },
                  { label: "Hydraulic Gear Pump", key: "pump" },
                  { label: "Dimensions (L×W×H)", key: "dimensions", mono: true }
                ].map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 font-bold text-slate-900 bg-slate-50">{row.label}</td>
                    {products.map((p) => (
                      <td
                        key={p.model}
                        className={`p-4 ${
                          compareModels.includes(p.model) ? "bg-cyan-50/60 font-semibold text-slate-900" : ""
                        } ${row.mono ? "font-mono text-xs" : ""}`}
                      >
                        {row.transform ? row.transform(p[row.key]) : p[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-4 font-bold text-slate-900 bg-slate-50">Controller</td>
                  <td className="p-4" colSpan={4}>Subzero 7510t (-40°C to +99°C) · Operating Range: 10°C to 60°C</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE SIZING CALCULATOR */}
      <section id="calculator" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">Free Engineering Tool</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Industrial Oil Chiller Sizing Calculator
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-200">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Oil Type</label>
                  <select
                    value={calcOilType}
                    onChange={(e) => setCalcOilType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  >
                    {Object.entries(oilPresets).map(([key, item]) => (
                      <option key={key} value={key}>{item.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Summer Safety Margin</label>
                  <select
                    value={calcSafetyMargin}
                    onChange={(e) => setCalcSafetyMargin(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  >
                    <option value={15}>15% (Standard)</option>
                    <option value={20}>20% (Peak Indian Summer)</option>
                    <option value={25}>25% (Heavy Duty)</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-600">Flow Rate</span>
                  <span className="font-mono text-cyan-800">{calcFlowLpm} LPM</span>
                </div>
                <input
                  type="range" min="5" max="120" value={calcFlowLpm}
                  onChange={(e) => setCalcFlowLpm(Number(e.target.value))}
                  className="w-full accent-cyan-700 cursor-pointer"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-slate-600">Oil Inlet Temp</span>
                    <span className="font-mono text-cyan-800">{calcInletTemp} °C</span>
                  </div>
                  <input
                    type="range" min="20" max="70" value={calcInletTemp}
                    onChange={(e) => setCalcInletTemp(Number(e.target.value))}
                    className="w-full accent-cyan-700 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-slate-600">Target Outlet Temp</span>
                    <span className="font-mono text-cyan-800">{calcOutletTemp} °C</span>
                  </div>
                  <input
                    type="range" min="10" max="50" value={calcOutletTemp}
                    onChange={(e) => setCalcOutletTemp(Number(e.target.value))}
                    className="w-full accent-cyan-700 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-700 pb-3">
                  <span>ΔT Drop</span>
                  <span className="text-white font-bold">{deltaT.toFixed(1)} °C</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Net Heat Load</div>
                    <div className="text-2xl font-extrabold mt-0.5">{rawLoadKw.toFixed(2)} kW</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">With +{calcSafetyMargin}% Margin</div>
                    <div className="text-2xl font-extrabold text-cyan-400 mt-0.5">{designLoadTr.toFixed(2)} TR</div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                    <span>Load Scale (0 – 10 TR)</span>
                    <span>{loadPercent}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 transition-all duration-200" style={{ width: `${loadPercent}%` }} />
                  </div>
                </div>
                {recommendedModel ? (
                  <div className="bg-cyan-950 border border-cyan-500/40 rounded-xl p-4">
                    <div className="text-[11px] font-mono uppercase text-cyan-300 font-bold">Recommended Model</div>
                    <div className="text-xl font-black mt-0.5">{recommendedModel.model}</div>
                    <div className="text-xs text-slate-300 mt-1">{recommendedModel.capacity} · Pump: {recommendedModel.pump}</div>
                  </div>
                ) : (
                  <div className="text-xs text-amber-300">Set inlet temperature higher than outlet temperature.</div>
                )}
              </div>

              <Link
                href={SUPPORT_URL}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                Quote {recommendedModel ? recommendedModel.model : "Custom Unit"} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left py-5 font-bold text-sm sm:text-base text-slate-900 flex justify-between items-center gap-4 hover:text-cyan-700 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaq === i ? (
                    <Minus className="w-4 h-4 text-cyan-700 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER CTA */}
      <section className="py-16 bg-cyan-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Need an OEM proposal for your plant?
            </h2>
           
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={SUPPORT_URL}
              className="bg-white hover:bg-slate-100 text-cyan-950 font-bold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Request RFQ Quote
            </Link>
            <a
              href="tel:8287885885"
              className="border border-cyan-500 hover:bg-cyan-800 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}