import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting product data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for title on ${request.url}`);
    }

    const productName = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    const brand = await page.locator(SELECTORS.DETAIL_BRAND).first().textContent().catch(() => '') || '';
    const price = await page.locator(SELECTORS.DETAIL_PRICE).first().textContent().catch(() => '') || '';
    const pricePerUnit = await page.locator(SELECTORS.DETAIL_PRICE_PER_UNIT).first().textContent().catch(() => '') || '';
    const category = await page.locator(SELECTORS.DETAIL_CATEGORY).first().textContent().catch(() => '') || '';
    const availability = await page.locator(SELECTORS.DETAIL_AVAILABILITY).first().textContent().catch(() => '') || 'In Stock (Assumed)';
    const imageUrl = await page.locator(SELECTORS.DETAIL_IMAGE).first().getAttribute('src').catch(() => '') || '';

    const data: OutputData = {
        url: request.url,
        productName: productName.replace(/\s+/g, ' ').trim(),
        brand: brand.replace(/\s+/g, ' ').trim(),
        price: price.replace(/\s+/g, ' ').trim(),
        pricePerUnit: pricePerUnit.replace(/\s+/g, ' ').trim(),
        category: category.replace(/\s+/g, ' ').trim(),
        availability: availability.replace(/\s+/g, ' ').trim(),
        imageUrl,
        scrapedAt: new Date().toISOString(),
    };

    if (data.productName) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'lead-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.productName} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
