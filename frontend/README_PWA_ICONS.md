# PWA Icons Setup Guide

To complete the PWA setup, you need to create app icons in various sizes.

## Required Icon Sizes

Create the following icon sizes and place them in `frontend/public/icons/`:

- `icon-72x72.png` (72x72 pixels)
- `icon-96x96.png` (96x96 pixels)
- `icon-128x128.png` (128x128 pixels)
- `icon-144x144.png` (144x144 pixels)
- `icon-152x152.png` (152x152 pixels)
- `icon-192x192.png` (192x192 pixels)
- `icon-384x384.png` (384x384 pixels)
- `icon-512x512.png` (512x512 pixels)

## How to Create Icons

1. **Design your icon** (recommended size: 512x512 pixels)
   - Use a simple, recognizable design
   - Ensure it looks good at small sizes
   - Use a transparent or solid background

2. **Resize to all required sizes** using:
   - Online tools: https://www.favicon-generator.org/
   - Image editing software (Photoshop, GIMP, etc.)
   - Command line tools (ImageMagick, etc.)

3. **Place icons in the correct folder:**
   ```
   frontend/public/icons/
   ├── icon-72x72.png
   ├── icon-96x96.png
   ├── icon-128x128.png
   ├── icon-144x144.png
   ├── icon-152x152.png
   ├── icon-192x192.png
   ├── icon-384x384.png
   └── icon-512x512.png
   ```

## Quick Setup (Using Online Tools)

1. Visit: https://www.pwabuilder.com/imageGenerator
2. Upload your 512x512 icon
3. Download the generated icon set
4. Extract and place in `frontend/public/icons/`

## Testing PWA

1. Build your app: `npm run build`
2. Serve the build: `npm run preview`
3. Open Chrome DevTools → Application → Manifest
4. Check for any errors
5. Test "Add to Home Screen" on mobile devices

## Note

For now, you can use placeholder icons or create a simple icon with your app name/logo.
The PWA will work without icons, but they enhance the user experience.

