# Carrefour Scraper

**Scrape Carrefour e-commerce catalogs for product pricing, availability, and unit metrics.**

The Carrefour Scraper is built for FMCG brands, retail analytics teams, and pricing intelligence platforms that need to programmatically monitor product assortments, dynamic pricing, and stock levels on Carrefour.fr.

## What can this Crawler do?

- ✅ **Product Extraction** - Product name, brand, category, and direct product URL.
- ✅ **Dynamic Pricing** - Extract both the absolute price and the price per unit (e.g., €/kg, €/L) which is critical for accurate FMCG comparisons.
- ✅ **Availability Monitoring** - Check stock status to monitor out-of-stock rates.
- ✅ **Visual Assets** - Pull the product image URL for visual database matching.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape Carrefour?

Carrefour is a dominant force in global retail. Scraping its online storefront helps you:

- 🎯 **Pricing Intelligence** - Monitor competitor pricing strategies and dynamic price shifts in real-time.
- 📊 **Brand Monitoring** - Track your brand's digital shelf presence, ensuring your products are in stock and priced correctly relative to competitors.
- 📍 **Market Research** - Analyze category assortments and new product introductions in the French market.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to the product | "https://www.carrefour.fr/p/..." |
| **productName** | Product name | "Café moulu Pur Arabica" |
| **brand**| Manufacturer | "Carte Noire" |
| **category**| Product hierarchy | "Epicerie sucrée" |
| **price**| Absolute price | "3,49 €" |
| **pricePerUnit**| Unit pricing | "13,96 € / kg" |
| **availability**| Stock status | "En stock" |
| **imageUrl** | Product photo | "https://media.carrefour.fr/..." |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide Carrefour category or search URLs (e.g. `https://www.carrefour.fr/boutique/epicerie-salee`).
3. **Configure options** - Set the maximum number of products to extract.
4. **Proxy Settings** - **CRITICAL:** Apify Datacenter proxies (FR Region) are strongly recommended to bypass geo-blocking and Datadome.
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$2.00 per 1,000 products** extracted.

## Is it legal?

Yes, scraping publicly available pricing and catalog data is generally legal for public data. Ensure you respect rate limits and terms of service. 

---

**License**: Apache-2.0 | **Version**: 1.0
