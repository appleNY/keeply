import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; Keeply/1.0; +http://localhost:3000)',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch URL');
        }

        const html = await response.text();
        const $ = cheerio.load(html);

        const getMeta = (prop) =>
            $(`meta[property="${prop}"]`).attr('content') ||
            $(`meta[name="${prop}"]`).attr('content');

        const getIcon = () =>
            $('link[rel="icon"]').attr('href') ||
            $('link[rel="shortcut icon"]').attr('href') ||
            $('link[rel="apple-touch-icon"]').attr('href') ||
            '';

        // Helper to resolve relative URLs
        const resolveUrl = (relativeUrl) => {
            if (!relativeUrl) return '';
            if (relativeUrl.startsWith('http')) return relativeUrl;
            return new URL(relativeUrl, url).toString();
        };

        const data = {
            title: getMeta('og:title') || $('title').text() || '',
            description: getMeta('og:description') || getMeta('description') || getMeta('twitter:description') || '',
            image: resolveUrl(getMeta('og:image') || getMeta('twitter:image')),
            siteName: getMeta('og:site_name') || '',
            type: getMeta('og:type') || 'website',
            favicon: resolveUrl(getIcon()),
            url: url,
        };

        return NextResponse.json(data);
    } catch (error) {
        console.error('Preview fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch preview' }, { status: 500 });
    }
}
