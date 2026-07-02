# How to Add Google Drive Images to CLADOVA Website

## Important Note
I cannot directly access Google Drive links. You'll need to either:
1. Upload the images as assets to this project
2. Host them on a public CDN
3. Make them publicly accessible via direct links

## Steps to Use Your Google Drive Images:

### Option 1: Make Google Drive Images Publicly Accessible
1. Right-click each image in Google Drive
2. Select "Get link" or "Share"
3. Change permissions to "Anyone with the link can view"
4. Copy the file ID from the URL
5. Use this format: `https://drive.google.com/uc?export=view&id=FILE_ID`

### Option 2: Upload Images as Project Assets (Recommended)
You can upload images and I'll help integrate them into the website.

## Where to Update Images:

### 1. Product Series Images
File: `/app/frontend/src/data/productSeries.js`

Replace the image URLs with your Google Drive public links for each model:
```javascript
{
  name: 'Andes Gold',
  image: 'YOUR_GOOGLE_DRIVE_PUBLIC_URL_HERE'
}
```

### 2. Update All Series:
- Rome Travertine: andes gold, andes grey, andes yellow, aegean white
- Greece Travertine: mookie ivory, kamu red, kamu grey
- Ocean Travertine: white, grey, mountain grey, andes yellow
- Ghana Travertine: sairo grey, sairo white
- Marble: castol blue, castol grey, castol white, veil grey, veil yellow
- Skyline: skyline grey, white, black
- Mount Celestial: celestial grey, white, beige
- Rough Surface: rough grey, beige, brown
- Polished Concrete: concrete grey, white, dark
- Brick: brick red, grey, white
- Wood: oak, walnut, maple
- Woven Series: woven grey, beige, white
- Rustic: rustic brown, grey, beige
- Linear Stone: linear grey, white, black
- Stone Alpes: alpes white, grey, beige

## Current Specifications Updated:
✅ 50 Years Guarantee (updated from 20+ years)
✅ Thickness: 3mm - 10mm (updated from 6mm-20mm)
✅ Sizes: 1200 x 600mm and 1200 x 2400mm (updated)
✅ Images added to Design Excellence section

## Need Help?
If you upload the images or provide public URLs, I can immediately integrate them into the website!
