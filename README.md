# Keeply

**Keeply** is a personal archiving service that allows you to lightly save and organize your favorite links and images.

## Features

### 🔗 Link Archiving
- **Smart Previews**: Automatically extracts metadata (Title, Description, Thumbnail) using Puppeteer for accurate previews.
- **Social Media Support**: Optimized for social media links (Instagram, Brunch, Naver Blog, etc.).
- **Clean List View**: Uniform layout for all saved items.

### 🖼️ Image Archiving
- **Smart Upload**:
    - **High-Efficiency Storage**: Large images are automatically compressed (Max 1000px) to fit within browser storage limits.
    - **Date-Based Titling**: Uploaded images are automatically named with the current date (e.g., `2025-12-14`) for easy organization.
- **Image Zoom (Lightbox)**: Click any image to view it in full-screen detail.

### 💾 Data Persistence
- **LocalStorage**: detailed data is saved securely in your browser's local storage.
- **No Login Required**: Instant utility without account creation.

## Getting Started

This is a [Next.js](https://nextjs.org) project.

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Vanilla CSS (Global variables, Dark mode friendly)
- **Logic**: React Hooks + Client-side Image Compression
- **Scraping**: Puppeteer (Server Action)
