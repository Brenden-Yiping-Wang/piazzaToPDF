# Changelog

All notable changes to the Piazza to PDF extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-17

### Added

- Initial release of Piazza to PDF Chrome Extension
- Core functionality to extract all Piazza posts from a class
- PDF generation with formatted output
- Progress tracking with real-time updates
- Error handling and user feedback
- Session-based authentication (uses existing Piazza login)
- Client-side processing (no backend server)
- Automatic PDF download
- Support for post metadata (number, subject, content, date, views, folders)
- Rate limiting prevention with request delays
- Modern, responsive UI with gradient design
- Status indicators (loading, success, error states)
- Icon generator utility
- Comprehensive documentation (README, SETUP, QUICKSTART, FEATURES)

### Technical Details

- Manifest V3 for Chrome extensions
- Content script for Piazza API interaction
- Background service worker
- jsPDF library for PDF generation
- Fetch API with credentials for authenticated requests
- HTML sanitization for clean text output
- Async/await pattern throughout

### Documentation

- README.md - Main documentation
- QUICKSTART.md - Quick start guide
- SETUP.md - Detailed setup instructions
- FEATURES.md - Feature documentation
- PROJECT_SUMMARY.md - Technical overview
- CHANGELOG.md - This file
- LICENSE - MIT License

## [Unreleased]

### Planned for Future Releases

#### v1.1.0 (Next Release)

- Add filtering by post type (questions vs notes)
- Add filtering by date range
- Include follow-up discussions in export
- Include instructor/student answers
- Option to include/exclude metadata
- Better HTML/LaTeX rendering
- Export statistics summary page

#### v1.2.0

- Multiple export formats (JSON, Markdown, HTML)
- Custom PDF styling options
- Table of contents in PDF
- Search within posts before export
- Dark mode for UI
- Export history tracking

#### v2.0.0

- Chrome Web Store release
- Advanced filtering and search
- Bulk export multiple classes
- Image inclusion in PDF
- LaTeX math rendering
- Syntax highlighting for code blocks
- Background/scheduled exports

### Known Issues

- Long posts are truncated in PDF (by design)
- LaTeX notation not rendered
- Embedded images not included
- Code blocks lose syntax highlighting
- Very large classes (1000+ posts) may be slow

### Browser Compatibility

- ✅ Google Chrome (v88+)
- ✅ Microsoft Edge (Chromium-based)
- ✅ Brave Browser
- ✅ Opera
- ❌ Firefox (different extension format needed)
- ❌ Safari (different extension format needed)

## Development Notes

### Version Numbering

- Major version (X.0.0): Breaking changes, major new features
- Minor version (0.X.0): New features, backwards compatible
- Patch version (0.0.X): Bug fixes, minor improvements

### Release Process

1. Update version in manifest.json
2. Document changes in CHANGELOG.md
3. Test thoroughly with various class sizes
4. Create git tag for version
5. Distribute updated extension

### Testing Checklist for Each Release

- [ ] Load extension successfully
- [ ] UI displays correctly
- [ ] Can export small class (< 10 posts)
- [ ] Can export medium class (50-100 posts)
- [ ] Can export large class (200+ posts)
- [ ] Progress bar updates correctly
- [ ] Error handling works
- [ ] PDF downloads automatically
- [ ] PDF content is accurate
- [ ] Works on different Piazza classes
- [ ] Works after Piazza logout/login
- [ ] No console errors
- [ ] Memory usage acceptable

### Contributors

- Initial development and design
- Based on piazza-api Python library for API understanding

### Feedback & Issues

Report issues or suggest features by creating a GitHub issue or pull request.

---

## Version Details

### [1.0.0] - 2025-10-17

#### Features

```
✅ Extract all posts from Piazza class
✅ Generate formatted PDF
✅ Progress tracking
✅ Error handling
✅ Session-based auth
✅ Automatic download
✅ Post metadata
✅ Rate limiting prevention
✅ Modern UI
✅ Documentation
```

#### File Structure

```
piazzaToPDF/
├── manifest.json (v1.0.0)
├── popup.html
├── popup.js
├── content.js
├── background.js
├── styles.css
├── generate-icons.html
├── README.md
├── QUICKSTART.md
├── SETUP.md
├── FEATURES.md
├── PROJECT_SUMMARY.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

#### API Endpoints Used

- `POST /logic/api?method=network.get_my_feed` - Get all post IDs
- `POST /logic/api?method=content.get` - Get individual post data

#### Dependencies

- jsPDF v2.5.1 (loaded from CDN)
- Chrome Extension API (Manifest V3)

#### Performance

- Small classes (< 50 posts): ~15 seconds
- Medium classes (50-200 posts): 30-60 seconds
- Large classes (200+ posts): 1-5 minutes

#### Known Limitations

- HTML content converted to plain text
- LaTeX not rendered
- Images not included
- Long posts truncated
- Browser tab must remain open during export

---

**Note**: This is version 1.0.0. Future versions will add more features based on user feedback.
