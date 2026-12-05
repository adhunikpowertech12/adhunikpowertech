// src/app/government-psu-panel-air-conditioners/page.js

import React from 'react';
import GovPanelAirConditioners from './govpanelairconditioners';

export const metadata = {
  title: 'Government & PSU Industrial Panel Air Conditioners | Adhunik Powertech',
  description:
    'Heavy-duty closed-loop IP55 electrical enclosure air conditioners engineered for Government Plants, PSUs, Defense, Railways, and Heavy Industries. Proven track record with SAIL, NMDC, and BARC. GeM Listed, Make In India Class-I Local Supplier.',
  keywords: [
    'Government Panel Air Conditioner',
    'PSU Enclosure Air Conditioner',
    'GeM Panel AC Supplier',
    'Steel Plant Control Panel AC',
    'Mining Crusher MCC Air Conditioner',
    'Nuclear Research Cabinet Cooler',
    'Railway Traction Panel AC',
    'Power Plant VFD Air Conditioner',
    'Make In India Industrial Panel AC',
    'Adhunik Powertech Panel AC'
  ],
  alternates: {
    canonical: 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners'
  },
  openGraph: {
    title: 'Industrial Panel Air Conditioners for Government & PSU Facilities | Adhunik Powertech',
    description:
      'Tropicalized 55°C closed-loop enclosure cooling for steel, mining, nuclear, power, and defense installations. Fulfill GFR 149 & Make In India mandates on GeM.',
    url: 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners',
    siteName: 'Adhunik Powertech',
    images: [
      {
        url: 'https://www.adhunikpowertech.com/pac3500.webp',
        width: 1200,
        height: 630,
        alt: 'Adhunik Government & PSU Industrial Panel Air Conditioners'
      }
    ],
    locale: 'en_IN',
    type: 'website'
  }
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.adhunikpowertech.com'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Panel Air Conditioners',
            item: 'https://www.adhunikpowertech.com/panel-air-conditioners'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Government & PSU Solutions',
            item: 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners'
          }
        ]
      },
      {
        '@type': 'Product',
        '@id': 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners#product',
        name: 'Adhunik Heavy-Duty Industrial Panel Air Conditioners (Government & PSU Grade)',
        image: 'https://www.adhunikpowertech.com/pac3500.webp',
        description:
          'High-ambient closed-loop industrial electrical panel air conditioners (250W to 7000W) engineered for government plants and public sector undertakings, isolating MCC, PLC, DCS, and VFD panels from ambient heat, moisture, and conductive dust.',
        brand: {
          '@type': 'Brand',
          name: 'Adhunik Powertech'
        },
        manufacturer: {
          '@type': 'Organization',
          '@id': 'https://www.adhunikpowertech.com/#organization',
          name: 'Adhunik Powertech Private Limited',
          url: 'https://www.adhunikpowertech.com',
          logo: 'https://www.adhunikpowertech.com/logo.webp',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '102, Tower 1, DLF Corporate Greens, Sector-74A',
            addressLocality: 'Gurugram',
            addressRegion: 'Haryana',
            postalCode: '122004',
            addressCountry: 'IN'
          }
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: '32000',
          highPrice: '285000',
          offerCount: '18',
          priceValidUntil: '2027-12-31',
          itemCondition: 'https://schema.org/NewCondition',
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: 'Adhunik Powertech Private Limited'
          }
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.8',
          reviewCount: '34',
          bestRating: '5',
          worstRating: '1'
        },
        award: [
          'Class-I Local Supplier (>50% Domestic Value Addition)',
          'Make In India Compliant under GFR Rule 149',
          'ISO 9001:2015 & CE Certified',
          'Type Tested IP55 Ingress Protection'
        ]
      },
      {
        '@type': 'ItemPage',
        '@id': 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners#webpage',
        url: 'https://www.adhunikpowertech.com/government-psu-panel-air-conditioners',
        name: 'Industrial Panel Air Conditioners for Government Plants & Public Sector Undertakings',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.adhunikpowertech.com/#website',
          name: 'Adhunik Powertech',
          url: 'https://www.adhunikpowertech.com'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GovPanelAirConditioners />
    </>
  );
}