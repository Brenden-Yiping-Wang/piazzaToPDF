# Setup Instructions

## Creating Icons

The extension requires three icon sizes. You can either:

### Option 1: Use placeholder icons

For testing, Chrome will work without icons (you'll just see a placeholder).

### Option 2: Create custom icons

Create three PNG files with these dimensions:

- `icon16.png` - 16x16 pixels
- `icon48.png` - 48x48 pixels
- `icon128.png` - 128x128 pixels

You can use any image editor or online tool like:

- [Favicon Generator](https://favicon.io/)
- Photoshop/GIMP
- Online PNG generators

Suggested design: A document/PDF icon with "P" for Piazza

### Option 3: Generate using HTML Canvas

Open `generate-icons.html` in a browser and it will create the icons for you.

## Loading the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right)
3. Click "Load unpacked"
4. Select the `piazzaToPDF` folder
5. The extension should now appear in your extensions list

## Testing

1. Go to [piazza.com](https://piazza.com) and log in
2. Navigate to any class (URL should be like `piazza.com/class/xyz123`)
3. Click the extension icon in the toolbar
4. Click "Export to PDF"
5. Wait for extraction to complete
6. PDF should automatically download

## Permissions Explained

- **activeTab**: Needed to access the current Piazza page
- **cookies**: Needed to read session cookies for authentication
- **host_permissions (piazza.com)**: Needed to make API requests to Piazza

## Common Issues

### Extension won't load

- Make sure all files are in the `piazzaToPDF` folder
- Check Chrome developer console for errors
- Icons are optional for testing

### "Not logged in" error

- Make sure you're logged in to Piazza
- Clear cookies and log in again
- Check that cookies are enabled

### Extraction fails

- Make sure you have access to the class
- Check if the class has any posts
- Try with a smaller class first

### PDF generation fails

- Check browser console for errors
- Make sure jsPDF is loading correctly
- Try refreshing the page

## Browser Compatibility

- ✅ Google Chrome (v88+)
- ✅ Microsoft Edge (Chromium)
- ✅ Brave Browser
- ✅ Opera
- ❌ Firefox (uses different extension format)
- ❌ Safari (uses different extension format)
