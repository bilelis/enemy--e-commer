"use client"

import { PRODUCTS } from "@/lib/products-data"

interface ProductSchemaProps {
  productId?: string
}

export default function Schema({ productId }: ProductSchemaProps) {
  if (productId) {
    // Product-specific schema is handled in the product page
    return null
  }

  // Generate schema for home page with all products
  const productsSchema = PRODUCTS.map(product => ({
    "@type": "Product",
    "name": product.name,
    "image": `https://enemy.tn${product.image}`,
    "description": product.description,
    "sku": product.id,
    "brand": {
      "@type": "Brand",
      "name": "ENEMY"
    },
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "TND",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": product.price,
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
  }))

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ENEMY Cosmetics",
    "url": "https://enemy.tn",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://enemy.tn/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "description": "Driven by Vision. Delivered by Discipline. Premium men's grooming products for the Tunisian market."
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": productsSchema
      })}} />
    </>
  )
}