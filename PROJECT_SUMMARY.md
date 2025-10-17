# Piazza to PDF - Project Summary

## Overview

A Chrome extension that exports all Piazza questions from a class into a single, formatted PDF file. The extension operates entirely client-side with no backend server required.

## Architecture

### Components

```
piazzaToPDF/
├── manifest.json          # Chrome extension configuration
├── popup.html            # Extension UI
├── popup.js              # UI logic and PDF generation
├── content.js            # Piazza API interaction
├── background.js         # Service worker
├── styles.css            # UI styling
├── generate-icons.html   # Icon generator utility
├── README.md            # Main documentation
├── QUICKSTART.md        # Quick start guide
├── SETUP.md             # Detailed setup instructions
├── FEATURES.md          # Feature documentation
├── LICENSE              # MIT License
└── .gitignore           # Git ignore rules
```

### Data Flow

1. **User Action**: Clicks "Export to PDF" in popup
2. **Message Passing**: Popup sends message to content script
3. **API Extraction**: Content script fetches posts from Piazza API
   - Fetches feed to get post IDs
   - Iterates through each post
   - Retrieves full post data
4. **Data Return**: Content script sends posts back to popup
5. **PDF Generation**: Popup generates PDF using jsPDF
6. **Download**: PDF automatically downloads to user's computer

### Key Technologies

- **Chrome Extension API**: Manifest V3
- **Piazza API**: Internal undocumented API
  - Endpoint: `https://piazza.com/logic/api`
  - Methods: `network.get_my_feed`, `content.get`
- **jsPDF**: Client-side PDF generation
- **Fetch API**: HTTP requests with credentials

## Authentication Flow

```
User logged in to Piazza
    ↓
Browser stores session cookies
    ↓
Extension reads cookies via Chrome API
    ↓
Cookies included in API requests (credentials: 'include')
    ↓
Piazza API authenticates user
```

## API Requests

### Get Feed

```javascript
POST https://piazza.com/logic/api?method=network.get_my_feed&aid={nonce}
Headers:
  - Content-Type: application/json
  - CSRF-Token: {session_id cookie}
Body:
  {
    "method": "network.get_my_feed",
    "params": {
      "nid": "network_id",
      "limit": 999999,
      "offset": 0,
      "sort": "updated"
    }
  }
```

### Get Post

```javascript
POST https://piazza.com/logic/api?method=content.get&aid={nonce}
Headers:
  - Content-Type: application/json
  - CSRF-Token: {session_id cookie}
Body:
  {
    "method": "content.get",
    "params": {
      "nid": "network_id",
      "cid": "post_id"
    }
  }
```

## Security Considerations

### What's Safe ✅

- Uses existing authenticated session
- No credential storage
- No data sent to third parties
- All processing client-side
- Read-only operations

### Permissions Explained

- `activeTab`: Access current Piazza page
- `cookies`: Read session cookies for auth
- `host_permissions`: Make requests to piazza.com

### Privacy

- No tracking
- No analytics
- No external servers
- No data persistence

## Performance Optimizations

1. **Rate Limiting Prevention**

   - 50ms delay between post requests
   - Prevents API blocking

2. **Async Operations**

   - Non-blocking UI updates
   - Background processing

3. **Memory Management**

   - Streaming approach for large classes
   - Content truncation in PDF

4. **Error Handling**
   - Graceful failures for individual posts
   - Continues extraction on errors

## Testing Checklist

- [ ] Load extension in Chrome
- [ ] Navigate to Piazza class page
- [ ] Click extension icon
- [ ] Export small class (< 10 posts)
- [ ] Verify PDF downloads
- [ ] Check PDF content accuracy
- [ ] Test with larger class (50+ posts)
- [ ] Test error cases (not logged in, wrong page, etc.)
- [ ] Test progress bar updates
- [ ] Test on different Chrome versions

## Deployment

### For Users

1. Download extension files
2. Open `chrome://extensions/`
3. Enable Developer mode
4. Load unpacked extension
5. Generate icons (optional)
6. Use extension

### For Chrome Web Store (Future)

1. Create developer account
2. Package extension as .zip
3. Create store listing
4. Submit for review
5. Wait for approval (3-7 days)

## Troubleshooting Guide

### Common Issues

| Issue                | Cause              | Solution                 |
| -------------------- | ------------------ | ------------------------ |
| Extension won't load | Missing files      | Check all files present  |
| "Not logged in"      | No session cookies | Log in to Piazza         |
| "Not on Piazza page" | Wrong URL          | Navigate to class page   |
| Extraction fails     | Network/API error  | Check console, retry     |
| Empty PDF            | No posts in class  | Verify class has content |
| Slow extraction      | Many posts         | Normal for 100+ posts    |

### Debug Mode

1. Right-click extension icon
2. Select "Inspect popup"
3. Check Console for errors
4. Monitor Network tab for API calls

## Code Quality

### Best Practices Followed

- ✅ Clear variable naming
- ✅ Modular functions
- ✅ Error handling
- ✅ Comments in complex sections
- ✅ Async/await pattern
- ✅ No hardcoded credentials

### Areas for Improvement

- Add unit tests
- Add integration tests
- More granular error messages
- Retry logic for failed requests
- Better HTML parsing
- LaTeX rendering support

## Limitations

1. **Content Fidelity**

   - HTML stripped to plain text
   - LaTeX not rendered
   - Images not included
   - Code formatting lost

2. **Scale**

   - Large classes (1000+ posts) slow
   - Memory intensive
   - Browser tab must stay open

3. **API Dependency**

   - Relies on undocumented API
   - May break if Piazza updates
   - No official support

4. **Browser Support**
   - Chrome/Edge only (Manifest V3)
   - No Firefox version
   - No Safari version

## Maintenance

### Regular Checks

- [ ] Test with latest Chrome version
- [ ] Verify Piazza API still works
- [ ] Update jsPDF if needed
- [ ] Monitor for user issues

### Update Process

1. Make changes locally
2. Test thoroughly
3. Update version in manifest.json
4. Update CHANGELOG
5. Distribute new version

## Documentation Index

- **README.md**: Main documentation, features, installation
- **QUICKSTART.md**: Quick start for new users
- **SETUP.md**: Detailed setup instructions
- **FEATURES.md**: Feature list and future enhancements
- **PROJECT_SUMMARY.md**: This file - technical overview
- **LICENSE**: MIT License terms

## Contact & Support

- Report bugs: Create GitHub issue
- Feature requests: Create GitHub issue
- Questions: Check documentation first

## Version History

- **v1.0.0** (2025-10): Initial release
  - Basic PDF export
  - Post extraction
  - Progress tracking
  - Error handling

## Future Roadmap

### Short Term (v1.1)

- Add post filtering
- Include follow-ups
- Better formatting

### Medium Term (v1.2)

- Multiple export formats
- LaTeX rendering
- Image inclusion

### Long Term (v2.0)

- Chrome Web Store release
- Advanced filtering
- Bulk class export
- Statistics dashboard

## Contributing

Contributions welcome! Areas that need help:

- Unit tests
- UI improvements
- LaTeX rendering
- Performance optimizations
- Firefox port

## Acknowledgments

- Based on [piazza-api](https://github.com/hfaran/piazza-api) Python library
- Uses [jsPDF](https://github.com/parallax/jsPDF) for PDF generation
- Inspired by need to archive class discussions

## License

MIT License - See LICENSE file for details
