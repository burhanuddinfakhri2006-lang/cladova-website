# Download Files Implementation Guide

## Overview
Three download buttons have been added to the Hero section and Products page:
1. **Image Gallery**
2. **Master Catalog**
3. **Specification Data Sheet**

Additionally, a **Download Project Portfolio** button has been added to the Portfolio page.

---

## Current Status
✅ All buttons are displayed correctly in the UI
⏳ Buttons are ready but need actual file links

---

## How to Add Download Functionality

### Option 1: Upload PDF Files to the Project

1. **Create a public folder for downloads** (if it doesn't exist):
   ```bash
   mkdir -p /app/frontend/public/downloads
   ```

2. **Upload your files to this folder**:
   - `image-gallery.pdf` or `image-gallery.zip`
   - `master-catalog.pdf`
   - `specification-data-sheet.pdf`
   - `project-portfolio.pdf`

3. **Update the button links**:

#### Hero Section (`/app/frontend/src/components/Hero.jsx`)
Find the download button section (around line 78-92) and update the buttons:

```jsx
<a 
  href="/downloads/image-gallery.pdf" 
  download
  className="group px-6 py-3 bg-white border-2 border-gray-300 text-black text-sm font-medium hover:border-black transition-all duration-300 flex items-center justify-center space-x-2"
>
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
  <span>Image Gallery</span>
</a>

<a 
  href="/downloads/master-catalog.pdf" 
  download
  className="group px-6 py-3 bg-white border-2 border-gray-300 text-black text-sm font-medium hover:border-black transition-all duration-300 flex items-center justify-center space-x-2"
>
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
  <span>Master Catalog</span>
</a>

<a 
  href="/downloads/specification-data-sheet.pdf" 
  download
  className="group px-6 py-3 bg-white border-2 border-gray-300 text-black text-sm font-medium hover:border-black transition-all duration-300 flex items-center justify-center space-x-2"
>
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
  <span>Specification Data Sheet</span>
</a>
```

#### Products Page (`/app/frontend/src/pages/ProductsPage.jsx`)
Similar updates around line 53-67.

#### Portfolio Page (`/app/frontend/src/pages/ProjectPortfolioPage.jsx`)
Find the "Download Project Portfolio" button and update:

```jsx
<a 
  href="/downloads/project-portfolio.pdf" 
  download
  className="group px-10 py-5 bg-white text-black text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 mx-auto shadow-xl"
>
  <Download size={24} />
  <span>Download Project Portfolio</span>
</a>
```

---

### Option 2: Use External Links (Google Drive, Dropbox, etc.)

If you have files hosted externally:

```jsx
<a 
  href="https://drive.google.com/your-file-link" 
  target="_blank"
  rel="noopener noreferrer"
  className="button-classes-here"
>
  <span>Download File</span>
</a>
```

---

## Files Needed

Upload these files when ready:

- [ ] **Image Gallery** (PDF or ZIP with multiple images)
- [ ] **Master Catalog** (PDF)
- [ ] **Specification Data Sheet** (PDF)
- [ ] **Project Portfolio** (PDF)

---

## Testing After Upload

1. Click each download button
2. Verify the file downloads correctly
3. Verify the file opens and displays content properly

---

## Notes

- All buttons are currently styled as `<button>` elements
- Change them to `<a>` tags when adding download links
- Add `download` attribute for direct downloads
- Add `target="_blank"` if you want to open in new tab instead of download
