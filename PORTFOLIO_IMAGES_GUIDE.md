# Portfolio Project Images Guide

## How to Add/Update Project Images

### Location
File: `/app/frontend/src/pages/ProjectPortfolioPage.jsx`

### Current Setup
Each project now has an `images` array instead of a single `image` property. This allows multiple images per project.

### How to Add More Images

#### Example Current Structure:
```javascript
{
  id: 1,
  name: 'Dubai Marina Towers',
  location: 'Dubai, UAE',
  year: '2023',
  category: 'High-Rise Residential',
  description: 'Premium exterior cladding...',
  images: [
    'https://images.unsplash.com/photo-1691425700573-5e2e6e4f6157?w=1200&q=80',
    'https://images.unsplash.com/photo-1619218070141-bcfeb8b93074?w=1200&q=80',
    'https://images.unsplash.com/photo-1615406020658-6c4b805f1f30?w=1200&q=80',
  ],
  specs: ['3,000 sq.m', 'Rome Travertine', '24-month project'],
}
```

### To Add Your Own Images:

#### Option 1: Upload to `/app/frontend/public/projects/`

1. Create a projects folder:
   ```bash
   mkdir -p /app/frontend/public/projects
   ```

2. Upload your images to this folder with clear naming:
   ```
   /app/frontend/public/projects/dubai-1.jpg
   /app/frontend/public/projects/dubai-2.jpg
   /app/frontend/public/projects/dubai-3.jpg
   ```

3. Update the images array:
   ```javascript
   images: [
     '/projects/dubai-1.jpg',
     '/projects/dubai-2.jpg',
     '/projects/dubai-3.jpg',
   ]
   ```

#### Option 2: Use External URLs
Simply replace the Unsplash URLs with your own hosted images:
```javascript
images: [
  'https://yourdomain.com/projects/image1.jpg',
  'https://yourdomain.com/projects/image2.jpg',
]
```

### Features

✅ **Click to View**: Click any project card to open image lightbox
✅ **Photo Count Badge**: Shows "X Photos" on each project card
✅ **Navigation**: 
   - Click left/right arrows
   - Use keyboard arrows (←/→)
   - Click thumbnails at bottom
✅ **Close Lightbox**:
   - Click X button
   - Press Escape key
✅ **Thumbnail Strip**: Shows all images with current image highlighted
✅ **Image Counter**: Shows "2 / 3" format in top-left
✅ **Project Info**: Name and location displayed at bottom

### Adding New Projects

Simply add a new object to the `projects` array:

```javascript
{
  id: 7,
  name: 'Your Project Name',
  location: 'City, Country',
  year: '2024',
  category: 'Project Type',
  description: 'Project description here...',
  images: [
    '/projects/your-project-1.jpg',
    '/projects/your-project-2.jpg',
    '/projects/your-project-3.jpg',
  ],
  specs: ['Spec 1', 'Spec 2', 'Spec 3'],
}
```

### Important Notes

- Each project must have at least 1 image
- Recommended image size: 1200px width or larger for best quality
- Image format: JPG, PNG, or WebP
- Keep image file sizes reasonable (under 500KB each for web performance)
- If a project has only 1 image, the navigation arrows won't show
- Thumbnail strip only appears if there are 2+ images

### Testing After Changes

1. Save the file
2. Refresh the browser (hot reload should work)
3. Click on a project card
4. Verify all images appear
5. Test navigation with arrows and thumbnails
6. Test keyboard shortcuts (←, →, Escape)
