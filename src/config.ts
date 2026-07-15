export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    productName: string;
    brand: string;
    price: string;
    pricePerUnit: string;
    category: string;
    availability: string;
    imageUrl: string;
    scrapedAt: string;
}

export const SELECTORS = {
    LISTING_LINK: 'article.product-card a[href*="/p/"]',
    DETAIL_TITLE: 'h1.pdp-title, h1[data-testid="pdp-title"]',
    DETAIL_BRAND: '.pdp-brand, [data-testid="pdp-brand"]',
    DETAIL_PRICE: '.pdp-price__amount, .product-price, [data-testid="pdp-price"]',
    DETAIL_PRICE_PER_UNIT: '.pdp-price__per-unit, [data-testid="pdp-price-per-unit"]',
    DETAIL_CATEGORY: 'nav.breadcrumb li:nth-last-child(2)',
    DETAIL_AVAILABILITY: '.pdp-availability, [data-testid="pdp-availability-status"]',
    DETAIL_IMAGE: '.pdp-image img, [data-testid="pdp-image"]',
    PAGINATION_NEXT: 'a[data-testid="pagination-next"]'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3,
};
