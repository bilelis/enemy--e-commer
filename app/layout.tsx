import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "ENEMY Cosmetics | Elite Men's Grooming & Hair Care Tunisia",
    template: "%s | ENEMY Cosmetics"
  },
  description: "Driven by Vision. Delivered by Discipline. Découvrez le Pack 3-en-1 contre les pellicules et le Prime Curl. Livraison rapide 24/48h et paiement à la livraison en Tunisie.",
  keywords: [
    "Meilleur pack barbe et cheveux Tunisie",
    "Produit luxe homme",
    "ENEMY Tunisie",
    "men's grooming Tunisia",
    "hair care Tunisia",
    "beard care Tunisia",
    "anti-dandruff shampoo Tunisia",
    "premium cosmetics Tunisia",
    "luxury grooming Tunisia"
  ],
  authors: [{ name: "ENEMY Cosmetics", url: "https://enemy.tn" }],
  creator: "ENEMY Cosmetics",
  publisher: "ENEMY Cosmetics",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "ENEMY Cosmetics | Elite Men's Grooming & Hair Care Tunisia",
    description: "Driven by Vision. Delivered by Discipline. Découvrez le Pack 3-en-1 contre les pellicules et le Prime Curl. Livraison rapide 24/48h et paiement à la livraison en Tunisie.",
    url: "https://enemy.tn",
    siteName: "ENEMY Cosmetics",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ENEMY Cosmetics - Elite Men's Grooming & Hair Care Tunisia",
      },
    ],
    locale: "fr_TN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ENEMY Cosmetics | Elite Men's Grooming & Hair Care Tunisia",
    description: "Driven by Vision. Delivered by Discipline. Découvrez le Pack 3-en-1 contre les pellicules et le Prime Curl. Livraison rapide 24/48h et paiement à la livraison en Tunisie.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "google-site-verification-code", // Replace with your Google verification code
  },
  generator: 'Next.js',
  applicationName: 'ENEMY Cosmetics',
  referrer: 'origin-when-cross-origin',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "ENEMY Cosmetics",
          "description": "Driven by Vision. Delivered by Discipline. Premium men's grooming products for the Tunisian market.",
          "url": "https://enemy.tn",
          "logo": "/logo.png",
          "foundingDate": "2023",
          "founder": {
            "@type": "Person",
            "name": "Oussema Triter"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+216XXXXXXXX",
            "contactType": "customer service",
            "areaServed": "TN",
            "availableLanguage": ["French", "Arabic", "English"]
          },
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "TN",
            "addressRegion": "Tunis",
            "addressLocality": "Tunis",
            "postalCode": "1000"
          },
          "sameAs": [
            "https://www.facebook.com/people/ENEMYtn/61568153217856/?locale=fr_CA",
            "https://www.instagram.com/enemy.tn/"
          ]
        })}} />
        
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "ENEMY Cosmetics",
          "image": "/logo.png",
          "telephone": "+216XXXXXXXX",
          "email": "contact@enemy.tn",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Tunis",
            "addressLocality": "Tunis",
            "addressRegion": "Tunis",
            "postalCode": "1000",
            "addressCountry": "TN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 36.8065,
            "longitude": 10.1818
          },
          "url": "https://enemy.tn",
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "18:00"
          },
          "areaServed": {
            "@type": "Country",
            "name": "TN"
          },
          "availableLanguage": ["French", "Arabic", "English"],
          "priceRange": "$$$",
          "paymentAccepted": ["Cash", "Pay upon delivery"]
        })}} />
        
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org/",
          "@type": "ItemList",
          "itemListElement": [
            {
              "@type": "Product",
              "name": "3 IN 1 - Bundle Complet",
              "image": "https://enemy.tn/images/3-20in-201-20thind-20l9ichra.webp",
              "description": "Le bundle complet contre les pellicules comprend tout ce dont vous avez besoin pour un cuir chevelu sain. Shampooing nettoyant + Conditionneur hydratant + Sérum brillance actif. Silicon free, ingrédients naturels.",
              "sku": "3IN1-BUNDLE-001",
              "mpn": "3IN1-BUNDLE-ENEMY",
              "brand": {
                "@type": "Brand",
                "name": "ENEMY"
              },
              "offers": {
                "@type": "Offer",
                "price": "99.00",
                "priceCurrency": "TND",
                "priceSpecification": {
                  "@type": "PriceSpecification",
                  "price": "99.00",
                  "priceCurrency": "TND",
                  "valueAddedTaxIncluded": "false"
                },
                "availability": "https://schema.org/InStock",
                "seller": {
                  "@type": "Organization",
                  "name": "ENEMY Cosmetics"
                },
                "shippingDetails": {
                  "@type": "OfferShippingDetails",
                  "shippingRate": {
                    "@type": "MonetaryAmount",
                    "value": "7.00",
                    "currency": "TND"
                  },
                  "shippingDestination": {
                    "@type": "DefinedRegion",
                    "addressCountry": "TN"
                  },
                  "deliveryTime": {
                    "@type": "ShippingDeliveryTime",
                    "businessDays": {
                      "@type": "OpeningHoursSpecification",
                      "validFrom": "1",
                      "validThrough": "2"
                    }
                  }
                }
              }
            },
            {
              "@type": "Product",
              "name": "Prime Curl - Crème Coiffante",
              "image": "https://enemy.tn/images/curly-20creme.webp",
              "description": "Crème de coiffage premium qui définit parfaitement les boucles avec une hydratation profonde. Texture légère et naturelle sans effet croquant, maintien 24h.",
              "sku": "PRIME-CURL-001",
              "mpn": "PRIME-CURL-ENEMY",
              "brand": {
                "@type": "Brand",
                "name": "ENEMY"
              },
              "offers": {
                "@type": "Offer",
                "price": "79.00",
                "priceCurrency": "TND",
                "priceSpecification": {
                  "@type": "PriceSpecification",
                  "price": "79.00",
                  "priceCurrency": "TND",
                  "valueAddedTaxIncluded": "false"
                },
                "availability": "https://schema.org/InStock",
                "seller": {
                  "@type": "Organization",
                  "name": "ENEMY Cosmetics"
                },
                "shippingDetails": {
                  "@type": "OfferShippingDetails",
                  "shippingRate": {
                    "@type": "MonetaryAmount",
                    "value": "7.00",
                    "currency": "TND"
                  },
                  "shippingDestination": {
                    "@type": "DefinedRegion",
                    "addressCountry": "TN"
                  },
                  "deliveryTime": {
                    "@type": "ShippingDeliveryTime",
                    "businessDays": {
                      "@type": "OpeningHoursSpecification",
                      "validFrom": "1",
                      "validThrough": "2"
                    }
                  }
                }
              }
            }
          ]
        })}} />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}