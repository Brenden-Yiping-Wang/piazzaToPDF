# Quick Start Guide

## 1. Generate Icons (Optional for Testing)

Open `generate-icons.html` in your browser and click "Generate All Icons" to create the extension icons. The files will download automatically - move them to the `piazzaToPDF` folder.

**Or skip this step** - Chrome will use default placeholders during development.

## 2. Load Extension in Chrome

1. Open Chrome and navigate to: `chrome://extensions/`
2. Toggle "Developer mode" ON (top-right corner)
3. Click "Load unpacked"
4. Navigate to and select the `piazzaToPDF` folder
5. The extension should now appear in your extensions list

## 3. Use the Extension

1. Go to [piazza.com](https://piazza.com) and log in
2. Navigate to a class page (URL: `piazza.com/class/[class-id]`)
3. Click the extension icon in your Chrome toolbar (or pin it for easy access)
4. Click "Export to PDF" button
5. Wait while it extracts all posts (progress bar shows status)
6. PDF will automatically download when complete

## Example URLs

Valid Piazza class pages look like:

- `https://piazza.com/class/abc123xyz`
- `https://piazza.com/class/lr7zqjxk4ok54x`

**Not valid:**

- `https://piazza.com` (homepage)
- `https://piazza.com/account` (account page)

## What Gets Exported

The PDF includes for each post:

- Post number (e.g., @123)
- Post type (question/note)
- Subject line
- Content (truncated if very long)
- Creation date
- View count
- Folders/tags

## Tips

- **For large classes**: Extraction may take 2-5 minutes for 100+ posts
- **Rate limiting**: Small delays between requests prevent blocking
- **Best results**: Use on classes with < 500 posts
- **Content**: HTML is automatically stripped to plain text in PDF
- **Privacy**: All processing happens locally, no data sent anywhere

## Troubleshooting

| Issue                | Solution                                             |
| -------------------- | ---------------------------------------------------- |
| Extension won't load | Ensure all files are in `piazzaToPDF` folder         |
| "Not on Piazza page" | Navigate to a class page, not homepage               |
| "Not logged in"      | Log in to Piazza in the same browser                 |
| Extraction stuck     | Refresh page and try again, check console for errors |
| PDF looks weird      | Some HTML/LaTeX may not render perfectly             |

## Next Steps

- Check out `SETUP.md` for detailed setup instructions
- See `README.md` for complete documentation
- Report issues or suggest features

## Development/Testing

To test with a small class first:

1. Find a class with just a few posts
2. Test the extraction
3. Verify the PDF looks correct
4. Then try with larger classes

To view console logs for debugging:

1. Right-click extension icon → Inspect popup
2. This opens DevTools for the popup
3. Check Console tab for errors/logs
