import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    let browser = null;

    try {
        // Launch the browser
        browser = await puppeteer.launch({
            headless: 'new', // Use new headless mode
            args: ['--no-sandbox', '--disable-setuid-sandbox'], // Required for some environments
        });

        const page = await browser.newPage();

        // Set a real browser user agent
        await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        // Navigate to the URL
        // waitUntil: 'domcontentloaded' is faster than 'networkidle0' but still waits for initial content
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10000 });

        // Extract data from the page context
        const data = await page.evaluate(() => {
            const getMeta = (prop) => {
                const element = document.querySelector(`meta[property="${prop}"]`) || document.querySelector(`meta[name="${prop}"]`);
                return element ? element.getAttribute('content') : null;
            };

            const getIcon = () => {
                const link = document.querySelector('link[rel="icon"]') ||
                    document.querySelector('link[rel="shortcut icon"]') ||
                    document.querySelector('link[rel="apple-touch-icon"]');
                return link ? link.getAttribute('href') : '';
            };

            const title = getMeta('og:title') || document.title || '';
            const description = getMeta('og:description') ||
                getMeta('description') ||
                getMeta('twitter:description') ||
                (document.querySelector('p') ? document.querySelector('p').innerText.slice(0, 200) : '') ||
                '';
            const image = getMeta('og:image') || getMeta('twitter:image') || '';
            const siteName = getMeta('og:site_name') || window.location.hostname;
            const type = getMeta('og:type') || 'website';
            const favicon = getIcon();

            return { title, description, image, siteName, type, favicon };
        });

        // Resolve relative URLs for image and favicon
        const resolveUrl = (relativeUrl) => {
            if (!relativeUrl) return '';
            try {
                return new URL(relativeUrl, url).toString();
            } catch (e) {
                return relativeUrl;
            }
        };

        data.image = resolveUrl(data.image);
        data.favicon = resolveUrl(data.favicon);
        data.url = url;

        // Smart Title Processing
        // If title is too long (likely a social media caption), extract the first sentence
        if (data.title && data.title.length > 50) {
            const fullText = data.title;

            // Try to find the first sentence ending with . ! ? or newline
            // We look for the first occurrence of these characters followed by space or end of string
            const firstSentenceRegex = /^.*?[.!?](\s|$)|^[^\n]+/;
            const match = fullText.match(firstSentenceRegex);

            let shortTitle = match ? match[0].trim() : fullText;

            // If the extracted sentence is still too long, truncate it
            if (shortTitle.length > 60) {
                shortTitle = shortTitle.substring(0, 60).trim() + '...';
            }

            // If description is missing or identical to the long title, use the full text as description
            if (!data.description || data.description === data.title) {
                data.description = fullText;
            }

            data.title = shortTitle;
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error('Preview fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch preview' }, { status: 500 });
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
