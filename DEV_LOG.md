# Development Log & Pivot History

This document records features that were attempted but discarded or significantly pivoted during development, along with the reasons and learnings.

## 1. Client-Side OCR (Automatic Title Extraction)

### 🎯 Goal
Automatically extract text (specifically titles) from uploaded images (e.g., book covers, screenshots) to populate the item title without user input.

### 🛠️ Implementation Attempt
-   **Library**: `tesseract.js` (v6)
-   **Strategy**:
    1.  Image Upload (Drag & Drop).
    2.  **Preprocessing**: Canvas API used to resize and apply **Binarization** (Grayscale + Thresholding) to create a high-contrast black-and-white image for the OCR engine.
    3.  **Recognition**: Ran Tesseract with `eng+kor` language packs.
    4.  **Heuristics**: Attempted to pick the "tallest" line of text as the title.

### 🚫 Reason for Abandonment
-   **Accuracy Issues**: Highly stylized fonts on book covers and complex backgrounds led to gibberish output or complete failure.
-   **Performance**: Loading the Tesseract core and language data was heavy for a simple utility.
-   **UX**: The "processing..." delay was noticeable, and the result was rarely perfect, requiring manual correction anyway.

### ✅ Pivot Solution
-   **Date-Based Naming**: Abandoned text extraction in favor of a fast, predictable default: `YYYY-MM-DD`.
-   **Benefit**: Instant upload speed and zero frustration from wrong guesses.

---

## 2. Card View vs. List View

### 🎯 Goal
Rich visual preview of saved items.

### 🛠️ Implementation Attempt
-   Initially implemented a **Card View** with large image previews.

### 🚫 Reason for Pivot
-   **Data Density**: Large images took up too much screen space.
-   **Focus**: The user prioritized *finding* the correct link/title over *seeing* the image decoration.

### ✅ Pivot Solution
-   **Unified List View**: All items (Links and Images) are displayed in a consistent, compact list format.
-   **Modal Preview**: Added a "Lightbox" feature to view images in full detail only when explicitly clicked.
