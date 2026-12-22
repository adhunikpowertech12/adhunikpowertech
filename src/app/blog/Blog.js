"use client"
import Link from "next/link";

export default function Blog() {
  const blogData = [

    {
      id: 1,
      title: "What is an Air Washer ?",
      date: "January 2025",
      image:
        "",
      link: "/what-is-an-air-washer",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1770979707/2_cryfy4.webp",
    },

    {
      id: 2,
      title: "What is a Ducted Air Cooler ?",
      date: "January 2025",
      image:
        "",
      link: "/what-is-a-ducted-air-cooler",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1747477707/ac4_txhqpt.webp",
    },

    {
      id: 3,
      title: "What is Panel Air Conditioners ?",
      date: "February 2025",
      image:
        "",
      link: "/what-is-panel-air-conditioners",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1764057226/pab_ffjxx7.webp",
    },

    {
      id: 4,
      title: "What is HVAC? Guide for Beginners",
      date: "February 2025",
      image:
        "",
      link: "/what-is-hvac",
      img: "/WhatisHVAC.webp",
    },

    {
      id: 5,
      title: "How to Choose HVAC Contractor in India ?",
      date: "March 2025",
      image:
        "",
      link: "/10-tips-for-choosing-an-HVAC-contractor-in-india",
      img: "/tips10.webp",
    },

    {
      id: 6,
      title: "Award-Winning Services in the HVAC Industry ",
      date: "March 2025",
      image:
        "",
      link: "/india-business-award-2025",
      img: "/blog/ibaaward2.webp",
    },

    {
      id: 7,
      title: "Understanding HVAC and Finding the Right Contractor in India",
      date: "April 2025",
      image:
        "",
      link: "/hire-The-Right-HVAC-Contractor-in-India",
      img: "/UnderstandingHVAC.webp",
    },

    {
      id: 8,
      title: "Top HVAC Contractor Across Delhi NCR and India ",
      date: "April 2025",
      image:
        "",
      link: "/top-HVAC-Contractor-Across-Delhi-NCR-and-India",
      img: "/hvac-contractor.webp",
    },

    {
      id: 9,
      title: "Choosing the Best HVAC Contractor for Your Commercial and Industrial Space ",
      date: "May 2025",
      image:
        "",
      link: "/choosing-the-best-HVAC-contractor-for-your-commercial-and-industrial-space",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1748256475/hvac_x2sop2.webp",
    },

    {
      id: 10,
      title: "BLDC Fan vs. Normal Fan: Save Up To 65% | Adhunik Air Care",
      date: "July 2025",
      image:
        "",
      link: "/difference-between-bldc-and-normal-fan",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1752217844/blog15_esyemu.webp",
    },

    {
      id: 11,
      title: "HVAC Excellence: 20 Years of Innovation",
      date: "July 2025",
      image:
        "",
      link: "/hvac-thumb-rule-and-formulas",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1752651101/formulas_paeknf.webp",
    },

    {
      id: 12,
      title: "Top Fire Fighting Contractors in Delhi | Adhunik FireXpert",
     date: "Aug 2025",
      image:
        "",
      link: "/top-fire-fighting-contractors-in-delhi",
      img: "https://res.cloudinary.com/dgx5cntyb/image/upload/v1746618767/topfire_jx2sgb.webp",
    },

    {
      id: 13,
      title: "How to Prevent Overheating in Electrical Cabinets: Industrial Cooling Solutions",
      date: "Aug 2025",
      image:
        "",
      link: "/how-to-prevent-overheating-in-electrical-cabinets",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1756274962/electrical_cabinets_1_cnlck0.webp",
    },

    {
      id: 14,
      title: "Adhunik HVAC Projects : The Legacy of Adhunik Powertech",
      date: "Sep 2025",
      image:
        "",
      link: "/adhunik-hvac-projects-the-legacy-of-adhunik-powertech",
      img: "https://www.daikin.com.mt/en_us/about/case-studies/supplying-a-complete-hvac-system-for-an-office-building/_jcr_content/image43.coreimg.png/1687764457327/dji-0044-2048x1152.png",
    },

    {
      id: 15,
      title: "Central Air Conditioning Systems in Delhi NCR : Your Guide to Choosing a Top Contractor & Energy-Efficient Solutions",
      date: "Sep 2025",
      image:
        "",
      link: "/central-air-conditioning-systems-in-delhi-ncr",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1757408310/central_hj3qhx.webp",
    },

    {
      id: 16,
      title: "Fire Extinguisher Guide for Delhi NCR : Types, Uses & Regulations | Adhunik FireXpert",
      date: "Sep 2025",
      image:
        "",
      link: "/fire-extinguisher-guide-for-delhi-ncr",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1757417516/fire_mcsmvc.webp",
    },

    {
      id: 17,
      title: "The Ultimate Guide to Fire Safety & Protection in Delhi NCR | Adhunik FireXpert",
      date: "Sep 2025",
      image:
        "",
      link: "/the-ultimate-guide-to-fire-safety-and-protection-in-delhi-ncr",
      img: "https://images.unsplash.com/photo-1576707995936-a6cffe26ef7b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },

    {
      id: 18,
      title: "Top HVAC Contractor in Noida | Adhunik Powertech",
      date: "Oct 2025",
      image:
        "",
      link: "/top-hvac-contractor-in-noida",
      img: "/top-hvac-contractor-in-noida.webp",
    },

    {
      id: 19,
      title: "5 Ways to Reduce Commercial HVAC Energy Consumption | Adhunik Powertech",
      date: "Nov 2025",
      image:
        "",
      link: "/reduce-hvac-energy-consumption",
      img: "/5 ways to reduce energy consumption.webp",
    },

     {
      id: 20,
      title: "Why Your Electrical Cabinet Needs a Panel AC | Adhunik Powertech",
      date: "Nov 2025",
      image:
        "",
      link: "/why-your-electrical-cabinet-needs-a-panel-ac",
      img: "/panel ac mounted on control panel.webp",
    },

    {
      id: 21,
      title: "A New Chapter of Excellence: Introducing Adhunik HVAC Projects",
      date: "Nov 2025",
      image:
        "",
      link: "/a-new-chapter-of-excellence-adhunik-hvac-projects",
      img: "/Adhunik HVAC Projects Logo.webp",
    },
     {
      id: 22,
      title: "HVAC Experts Gurugram: AC & Heating Services",
      date: "Nov 2025",
      image:
        "",
      link: "/hvac-experts-in-gurugram",
      img: "/hvacexperts.webp",
    },

      {
      id: 23,
      title: "Best Panel AC Manufacturer India | Govt Approved",
      date: "Nov 2025",
      image:
        "",
      link: "/panel-ac-manufacturer-india",
      img: "/panelac.webp",
    },

      {
      id: 24,
      title: "Why Panel AC Is Your Best Investment in 2025 | Adhunik Powertech",
      date: "Nov 2025",
      image:
        "",
      link: "/why-panel-ac-is-your-best-investment",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1763445437/Panelac-blog_xk9t4l.webp",
    },

     {
      id: 25,
      title: "Hydraulic Oil Chiller Maintenance Checklist",
      date: "Nov 2025",
      image:
        "",
      link: "/oil-chiller-maintenance-alerts",
      img: "/hydraulic-oil-chiller.webp",
    },
    {
      id: 26,
      title: "Evaporative Cooling vs AC: Best Industrial Air Cooling Solution",
      date: "Feb 2026",
      image:
        "",
      link: "/best-industrial-air-cooling-solution",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1770705914/evaoprative_air_coolingvs_ac_ewjq1b.webp",
    },
      {
      id: 27,
      title: "Panel AC vs. Cooling Fans: Industrial Cooling Guide",
      date: "Feb 2026",
      image:
        "",
      link: "/panel-air-conditioner-vs-cooling-fans",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1771330538/Panel_AC_vs._Cooling_Fans_pooufv.webp",
    },
   
     {
      id: 28,
      title: "Best Air Cooling Solutions in Delhi NCR | Adhunik Powertech",
      date: "March 2026",
      image:
        "",
      link: "/best-air-cooling-solutions",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1773394518/Air_cooling_solution_mh3hj2.webp",
    },
  
    {
      id: 29,
      title: "Cleanroom HVAC Guide: Pharma Manufacturing (2026)",
      date: "March 2026",
      image:
        "",
      link: "/cleanroom-hvac-guide",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1774608929/cleanroomguide_tze0yq.webp",
    },
     {
      id: 30,
      title: "Choose the Best HVAC Company in Haridwar | Expert Guide",
      date: "April 2026",
      image:
        "",
      link: "/choose-right-hvac-company-in-haridwar",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1775817226/hvaccompanyinharidwar_zvgumq.webp",
    },
    {
      id: 31,
      title: "Top 10 HVAC Companies in Haridwar | Adhunik Powertech",
      date: "April 2026",
      image:
        "",
      link: "/top-hvac-companies-in-haridwar",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1775890444/haridwarhvac_u6fnes.webp",
    },
     {
      id: 32,
      title: "Best HVAC Services in Haridwar | The Complete Guide",
      date: "April 2026",
      image:
        "",
      link: "/best-hvac-services-haridwar",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1776057546/besthvacservicesinharidwar_efifa7.webp",
    },
      {
      id: 33,
      title: "Advantages of Panel AC for Industrial Cooling | Guide",
      date: "April 2026",
      image:
        "",
      link: "/panel-ac-advantages",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1776406523/panel-ac-advantages_smbjao.webp",
    },
     {
      id: 34,
      title: "Trusted HVAC Consultants in Delhi NCR | Adhunik Powertech",
      date: "April 2026",
      image:
        "",
      link: "/hvac-consultants-in-delhi-ncr",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1777031578/Trusted_HVAC_Consultants_in_Delhi_NCR_zucxru.webp",
    },
    {
      id: 35,
      title: "Panel AC Maintenance Checklist | Adhunik Powertech",
      date: "May 2026",
      image:
        "",
      link: "/panel-ac-maintenance-checklist",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1778061950/Panel_AC_Maintenance_Checklist_glnfpe.webp",
    },
     {
      id: 36,
      title: "How to Choose the Right Panel Air Conditioner | Adhunik Powertech",
      date: "May 2026",
      image:
        "",
      link: "/how-to-choose-the-right-panel-ac",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1778587790/How_to_Choose_the_Right_Panel_Air_Conditioner_udm2kc.webp",
    },
     {
      id: 37,
      title: "Best Industrial Air Cooling in Haridwar & Roorkee | Adhunik Powertech",
      date: "May 2026",
      image:
        "",
      link: "/air-cooling-haridwar-roorkee",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1779273157/Air_Cooling_in_Haridwar_Roorkee_bfo5dw.webp",
    }, 
    {
      id: 38,
      title: "Best Commercial Air Conditioning in Roorkee | Adhunik Powertech",
      date: "May 2026",
      image:
        "",
      link: "/best-air-conditioning-in-roorkee",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1779867467/Commerical-ac-in-roorkee_rgmmkz.webp",
    }, 
       {
      id: 39,
      title: "Cleanroom Wall Panels for GMP & ISO Cleanrooms | Adhunik Powertech",
      date: "June 2026",
      image:
        "",
      link: "/cleanroom-wall-panels",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1780555671/modular-cleanroom-wall-panels_nkbgjv.webp",
    },
      {
      id: 40,
      title: "Benefits of Modular Cleanrooms Over Conventional Construction",
      date: "June 2026",
      image:
        "",
      link: "/modular-cleanroom-vs-conventional",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1780651741/benefits-of_modular-cleanrooms-over_conventional_ahf4jx.webp",
    },
     {
      id: 41,
      title: "Cleanroom Manufacturer in Roorkee & Haridwar | Adhunik Powertech",
      date: "June 2026",
      image:
        "",
      link: "/cleanroom-manufacturer-in-roorkee-haridwar",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1782469867/cleanroom_manufacturer_sk2szl.webp",
    },
    {
      id: 42,
      title: "Is Your HVAC System Reducing Product Quality? Find Out",
      date: "June 2026",
      image:
        "",
      link: "/hvac-system-product-quality",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1782800892/Current_HVAC_System_Affecting_Product_Quality_fzv43r.webp",
    }, 
    {
      id: 43,
      title: "Modular Cleanroom Ceiling Systems: Types, Materials, and Installation Guide",
      date: "July 2026",
      image:
        "",
      link: "/cleanroom-ceiling-systems",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1783673014/Cleanroom_Ceiling_System_tjuope.webp",
    }, 
    {
      id: 44,
      title: "Cleanroom Doors: Types, Materials & Selection Guide (2026)",
      date: "July 2026",
      image:
        "",
      link: "/cleanroom-doors",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1784194948/cleanroom-doors_k1nro5.webp",
    }, 
      {
      id: 45,
      title: "ISO Class 6 vs 7 vs 8 Cleanroom Guide: HVAC Design & ACH",
      date: "July 2026",
      image:
        "",
      link: "/iso-6-vs-7-vs-8-cleanrooms",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1784531334/Iso_Classifications_osayue.webp",
    },
     {
      id: 46,
      title: "Pharmaceutical Cleanroom Experts | Turnkey GMP Solutions India",
      date: "July 2026",
      image:
        "",
      link: "/pharma-cleanroom-contractor-india",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1785494265/cleanroom_contractor_kxdebm.webp",
    },
    {
      id: 47,
      title: "Pass Box vs Air Shower: What's the Difference?",
      date: "Aug 2026",
      image:
        "",
      link: "/pass-box-vs-air-shower",
      img: "https://res.cloudinary.com/ddkyx2jhh/image/upload/v1787657181/Pass-Box-vs-Air-Shower_krfeov.webp",
    },
    {
      id: 48,
      title: "Electrical Panel Segregation StandardsForm 1, 2, 3, 4a, 4b | Panel Separation Guide (IEC 61439-2)",
      date: "Oct 2026",
      image: "",
      link: "/form-1-form-2-form-3-form-4a-form-4b-panel-separation-guide",
      img: "/Internal Panel Separation Guide.webp",
    },
    {
      id: 49,
      title: "Top 10 HVAC Companies in India (2026 Guide)",
      date: "Oct 2026",
      image: "",
      link: "/top-10-hvac-companies-in-india",
      img: "/top-10-hvac-companies-in-india.webp",
    },
    {
      id: 50,
      title: "Top Fire Fighting Contractors in India (2026 Guide)",
      date: "Oct 2026",
      image: "",
      link: "/top-fire-fighting-contractors-in-india",
      img: "/Top Fire Contractors.webp",
    },
    {id: 51,
      title: "Panel AC for CNC Machines | Sizing, Installation & VFD Protection",
      date: "Oct 2026",
      image: "",
      link: "/panel-ac-for-cnc-machines",
      img: "/Panel ac for cnc machines.webp",
    },
    {id: 52,
      title: "Panel for GeM portal | Procurement Guide for PSUs & Government Tenders",  
      date: "Oct 2026",
      image: "",
      link: "/panel-air-conditioners-in-gem",
      img: "/Precure panel ac on gem.webp",
    },
    {id: 53,
      title: "Industrial Panel Air Conditioner (Panel AC) for Electrical & Control Panels",
      date: "Oct 2026",
      image: "",
      link: "/panel-air-conditioner-panelac",
      img: "/Industrial Panel Air Conditioner.webp",
    },
    {id: 54,
      title: "Best Panel AC in India: Sizing & Manufacturer Guide | Adhunik Powertech",
      date: "Oct 2026",
      image: "",
      link: "/best-panel-ac-in-india",
      img: "/Best panel ac in india.webp",
    },
    {id:55,
      title: "Top & Best HVAC Contractor in Rajasthan | Adhunik Powertech",
      date: "Oct 2026",
      image: "",
      link: "/hvac-contractor-in-rajasthan",
      img:"/Top and Best HVAC Contractor in Rajasthan.webp",
    },
    {id:56,
      title: "Top & Best HVAC Contractor in Madhya Pradesh | Adhunik Powertech",
      date: "Oct 2026",
      image: "",
      link: "/hvac-contractor-in-madhya-pradesh",
      img:"/Top and Best HVAC Contractor in Madhya Pradesh.webp",
    },
    {id:57,
      title: "Top & Best HVAC Contractor in Gujarat | Adhunik Powertech",
      date: "Oct 2026",
      image: "",
      link: "/hvac-contractor-in-gujarat",
      img:"/Top and Best HVAC Contractor Gujarat.webp",
    },
    {id:58,
      title: "Top & Best Panel AC Manufacturer in Pune | Adhunik Powertech",
      date: "Oct 2026",
      image: "",
      link: "/top-best-panel-ac-manufacturer-in-pune",
      img:"/Top Panel ac manufacturer in pune.webp",
    },
    {id:59,
      title: "Top Panel AC Manufacturer in Gujarat | Industrial Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/top-panel-ac-manufacturer-in-gujarat",
      img:"/Top Panel ac manufacturer in Gujarat.webp",
    },
    {id:60,
      title: "Top Panel AC Manufacturer in Bangalore | CNC Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/top-panel-ac-manufacturer-in-bangalore",
      img:"/Top Panel ac manufacturer in Bangalore.webp",
    },
    {id:61,
      title: "Top HVAC Contractor in Noida | Adhunik Powertech",
      date: "Nov 2026",
      image: "",
      link: "/hvac-contractor-in-noida",
      img:"/Top HVAC Contractor in Noida.webp",
    },
    {id:62,
      title: "Panel AC Manufacturer and Supplier in Andhra Pradesh",
      date: "Nov 2026",
      image: "",
      link: "/panel-ac-manufacturer-and-supplier-in-andhra-pradesh",
      img:"/Panel AC Manufacturer and Supplier in Andhra Pradesh.webp",
    },
    {id:63,
      title: "Panel AC Manufacturer in Ghaziabad",
      date: "Nov 2026",
      image: "",
      link: "/panel-ac-manufacturer-in-ghaziabad",
      img:"/Panel AC Manufacturer in Ghaziabad.webp",
    },
    {id:64,
      title: "Top Panel AC Manufacturer in kolkata | Industrial Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/panel-ac-manufacturer-in-kolkata",
      img:"/Top Panel ac manufacturer in kolkata.webp", 
    },
    {id:65,
      title: "Top Panel AC Manufacturer in Odisha | Industrial Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/panel-ac-manufacturer-in-odisha",
      img:"/Top Panel ac manufacturer in odisha.webp", 
    },
    {id:66,
      title: "Top Panel AC Manufacturer in Gurugram | Industrial Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/top-panel-ac-manufacturer-in-gurugram",
      img:"/Top Panel ac manufacturer in gurugram.webp", 
    },
    {id:67,
      title: "Top Panel AC Manufacturer in Manesar | Industrial Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/top-panel-ac-manufacturer-in-manesar",
      img:"/Top Panel ac manufacturer in manesar.webp", 
    },
    {id:68,
      title: "Top Panel AC Manufacturer in Hyderabad | Industrial Enclosure Coolers",
      date: "Nov 2026",
      image: "",
      link: "/top-panel-ac-manufacturer-in-hyderabad",
      img:"/Top Panel ac manufacturer in hyderabad.webp",
    },
    {id:69,
      title: "Government & PSU Industrial Panel Air Conditioners",
      date: "Dec 2026",
      image: "",
      link: "/government-psu-panel-air-conditioners",
      img:"/Government & PSU Industrial PAC.webp",
    },
    {id:70,
      title: "Industrial Oil Chiller Manufacturer in India | CNC & Hydraulic Oil Chillers",
      date: "Dec 2026",
      image: "",
      link: "/industrial-oil-chiller-manufacturer-in-india",
      img:"/industrial oil chiller manufacturer in india.webp",
    },
    {id:71,
      title: "Top Industrial Oil Chiller Manufacturer in India",
      date: "Dec 2026",
      image: "",
      link: "/top-industrial-oil-chiller-manufacturer-in-india",
      img:"/Top Industrial Oil Chiller Manufacturer in India.webp",
    },
    ];
  

 return (
  <>
    <div className="container mt-28 px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-2xl py-3 mb-4 font-bold md:text-4xl md:leading-tight text-transparent bg-clip-text bg-gradient-to-r to-[#06b6d4] from-[#0ea5e9]"> 
          Featured Blogs 
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Creating a shallow copy with [...blogData] fixes the key tracking/rendering bugs */}
          {[...blogData].reverse().map((blog) => (
            <Link
              key={blog.id || blog.title} // Fallback key just in case an id is missing
              className="group border border-cyan-500 relative flex flex-col w-full bg-cover bg-center rounded-xl hover:shadow-lg transition"
              href={blog.link || "#"} // Fallback prevents "undefined href" error from crashing Next.js
              style={{
                backgroundImage: `url('${blog.image || ""}')`,
              }}
            >
              <div className="pt-0 p-4 md:p-6">
                <div className="card w-full max-w-sm overflow-hidden rounded-md bg-white">
                  <div className="w-full h-60 flex items-center justify-center bg-gray-100">
                    <img
                      src={blog.img}
                      alt={blog.title}
                      className="w-full h-full object-contain rounded-md"
                      loading="lazy"
                      height="300"
                      width="300"
                    />
                  </div>
                </div>

                <div className="mt-4 text-start flex flex-col">
                  <h2 className="text-cyan-800 group-hover:text-gray-500 font-semibold font-sans">
                    {blog.title}
                  </h2>
                  <div className="date text-[14px] mt-1 font-sans text-cyan-700">
                    {blog.date}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      {/* End Title */}
    </div>
  </>
);
}
