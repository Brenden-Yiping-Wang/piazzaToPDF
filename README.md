# Piazza to PDF Chrome Extension

A Chrome extension that allows you to export all Piazza questions from a class into a single PDF file.

## Features

- ✅ Extracts all posts from a Piazza class
- ✅ Works with your existing Piazza login session (no backend needed)
- ✅ Generates a formatted PDF with all questions
- ✅ Shows progress during extraction
- ✅ Includes post metadata (number, subject, content, dates, views, folders)
- ✅ Automatic download

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked"
4. Select the `piazzaToPDF` folder

## Usage

1. Log in to Piazza and navigate to a class page (e.g., `https://piazza.com/class/abc123`)
2. Click the extension icon in your Chrome toolbar
3. Click the "Export to PDF" button
4. Wait for the extraction to complete (progress bar will show status)
5. The PDF will automatically download when ready

## How It Works

The extension:

1. Extracts the network/class ID from the current Piazza page URL
2. Uses your existing session cookies to authenticate with Piazza's API
3. Fetches the feed to get all post IDs
4. Iterates through each post and retrieves full details
5. Generates a PDF using jsPDF library
6. Triggers an automatic download

## Requirements

- Google Chrome or Chromium-based browser
- Active Piazza login session
- Must be on a Piazza class page

## API Endpoints Used

The extension makes requests to Piazza's internal API:

- `POST https://piazza.com/logic/api?method=network.get_my_feed` - Get all post IDs
- `POST https://piazza.com/logic/api?method=content.get` - Get individual post details

## Privacy & Security

- No data is sent to any third-party servers
- All processing happens locally in your browser
- Uses your existing Piazza session cookies for authentication
- No credentials are stored by the extension

## Limitations

- Large classes with many posts may take several minutes to export
- Very long posts are truncated in the PDF to save space
- Rate limiting: Small delays between requests to avoid being blocked by Piazza

## Troubleshooting

**"Not logged in to Piazza"**

- Make sure you're logged in to Piazza in the same browser
- Try refreshing the Piazza page

**"Could not extract network ID"**

- Make sure you're on a class page (URL should contain `/class/`)
- Not on the main Piazza homepage

**"Failed to fetch posts"**

- Check your internet connection
- Try refreshing the page and logging in again
- The class might be empty or you might not have access

## Development

The extension consists of:

- `manifest.json` - Extension configuration
- `popup.html/js` - User interface
- `content.js` - Content script for Piazza page interaction
- `background.js` - Background service worker
- `styles.css` - Styling

## License

MIT License - feel free to modify and distribute
