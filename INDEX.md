# Piazza to PDF Extension - Complete Index

## 📋 Quick Navigation

### Getting Started (Read These First!)

1. **[QUICKSTART.md](QUICKSTART.md)** - Get up and running in 5 minutes
2. **[SETUP.md](SETUP.md)** - Detailed installation and configuration
3. **[README.md](README.md)** - Complete feature overview and usage

### Documentation

4. **[FEATURES.md](FEATURES.md)** - Feature list and future enhancements
5. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Technical architecture and API details
6. **[CHANGELOG.md](CHANGELOG.md)** - Version history and release notes
7. **[INDEX.md](INDEX.md)** - This file

### Utilities

8. **[generate-icons.html](generate-icons.html)** - Generate extension icons

### Legal

9. **[LICENSE](LICENSE)** - MIT License

---

## 📁 File Reference

### Core Extension Files

| File            | Purpose        | Description                                       |
| --------------- | -------------- | ------------------------------------------------- |
| `manifest.json` | Configuration  | Chrome extension manifest (v3)                    |
| `popup.html`    | UI             | Main interface shown when clicking extension icon |
| `popup.js`      | Logic          | Handles UI interactions and PDF generation        |
| `content.js`    | API            | Interacts with Piazza API to fetch posts          |
| `background.js` | Service Worker | Background processing and message handling        |
| `styles.css`    | Styling        | Modern gradient design for popup                  |

### Documentation Files

| File                 | Purpose         | For Who                             |
| -------------------- | --------------- | ----------------------------------- |
| `README.md`          | Overview        | Everyone - start here               |
| `QUICKSTART.md`      | Quick setup     | New users wanting fast setup        |
| `SETUP.md`           | Detailed setup  | Users wanting thorough instructions |
| `FEATURES.md`        | Features        | Users and contributors              |
| `PROJECT_SUMMARY.md` | Technical docs  | Developers and contributors         |
| `CHANGELOG.md`       | Version history | Everyone tracking updates           |
| `INDEX.md`           | Navigation      | Anyone looking for specific info    |

### Utility Files

| File                  | Purpose                                           |
| --------------------- | ------------------------------------------------- |
| `generate-icons.html` | Create extension icons (16x16, 48x48, 128x128 px) |
| `.gitignore`          | Git ignore rules                                  |
| `LICENSE`             | MIT License terms                                 |

---

## 🚀 Quick Start Paths

### Path 1: "I Just Want It To Work"

1. Read [QUICKSTART.md](QUICKSTART.md)
2. Open `generate-icons.html` → Generate icons
3. Load extension in Chrome
4. Go to Piazza class → Click extension → Export

### Path 2: "I Want To Understand It"

1. Read [README.md](README.md)
2. Read [SETUP.md](SETUP.md)
3. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
4. Set up and test
5. Read [FEATURES.md](FEATURES.md) for advanced usage

### Path 3: "I Want To Contribute"

1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
2. Review code in core files
3. Check [FEATURES.md](FEATURES.md) for enhancement ideas
4. Review [CHANGELOG.md](CHANGELOG.md) for version history
5. Make improvements

---

## 🎯 Use Cases

### Export All Questions for Offline Study

- **Files to read**: QUICKSTART.md
- **What you need**: Chrome, Piazza login
- **Time**: 5 minutes setup + export time

### Archive a Class Before It Closes

- **Files to read**: README.md, SETUP.md
- **What you need**: Chrome, Piazza access
- **Time**: 10 minutes setup + export time

### Extract Data for Analysis

- **Files to read**: PROJECT_SUMMARY.md, FEATURES.md
- **What you need**: Understanding of API structure
- **Time**: May need to modify code for JSON export

### Contribute to Development

- **Files to read**: All documentation
- **What you need**: JavaScript knowledge, Chrome dev experience
- **Time**: Several hours to understand architecture

---

## 🔧 Development Reference

### Key Functions

#### popup.js

- `exportToPDF()` - Main export handler
- `generatePDF(posts, networkId)` - PDF generation
- `updateStatus(message, type)` - UI updates
- `updateProgress(current, total)` - Progress bar

#### content.js

- `extractAllPosts(networkId)` - Main extraction
- `fetchFeed(networkId)` - Get all post IDs
- `fetchPost(networkId, cid)` - Get single post
- `generateNonce()` - Generate API nonce
- `getCsrfToken()` - Get CSRF token from cookies

#### background.js

- Message forwarding between popup and content script

### API Endpoints

```javascript
// Get Feed
POST https://piazza.com/logic/api?method=network.get_my_feed&aid={nonce}

// Get Post
POST https://piazza.com/logic/api?method=content.get&aid={nonce}
```

### Data Structure

```javascript
// Post Object
{
  id: "post_hash",
  nr: 123,
  type: "question",
  subject: "Question subject",
  content: "Question content",
  created: "2025-10-17T12:00:00Z",
  folders: ["homework", "lecture1"],
  unique_views: 42,
  tags: ["unanswered"],
  num_favorites: 5
}
```

---

## 📊 Performance Guide

| Class Size | Posts   | Time   | Notes                                |
| ---------- | ------- | ------ | ------------------------------------ |
| Small      | < 50    | ~15s   | Fast, recommended for testing        |
| Medium     | 50-200  | 30-60s | Normal performance                   |
| Large      | 200-500 | 1-3m   | May require patience                 |
| Very Large | 500+    | 3-10m  | Consider filtering in future version |

---

## ❓ FAQ Quick Links

### Installation Issues

→ See [SETUP.md](SETUP.md) - Troubleshooting section

### Usage Questions

→ See [README.md](README.md) - Usage section

### Technical Details

→ See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Architecture section

### Feature Requests

→ See [FEATURES.md](FEATURES.md) - Future Enhancements section

### API Questions

→ See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - API Requests section

---

## 🛠️ Customization Guide

### Change PDF Styling

- Edit `generatePDF()` function in `popup.js`
- Modify font sizes, colors, spacing
- See jsPDF documentation

### Add Filtering

- Add UI elements to `popup.html`
- Modify extraction logic in `content.js`
- Update `generatePDF()` in `popup.js`
- See [FEATURES.md](FEATURES.md) for examples

### Support Other Export Formats

- Add export function to `popup.js`
- Update UI in `popup.html`
- See [FEATURES.md](FEATURES.md) - JSON Export example

### Improve Performance

- Adjust delay in `content.js` (line with `setTimeout`)
- Implement parallel requests (careful with rate limiting)
- Add caching mechanism

---

## 📝 Checklist: First Time Setup

- [ ] Read QUICKSTART.md
- [ ] Generate icons using generate-icons.html
- [ ] Load extension in Chrome (chrome://extensions/)
- [ ] Log in to Piazza
- [ ] Navigate to a class page
- [ ] Click extension icon
- [ ] Test export with small class
- [ ] Verify PDF downloaded correctly
- [ ] Check PDF content accuracy
- [ ] Read README.md for advanced features

---

## 🎓 Learning Path

### Beginner (Just Using It)

1. QUICKSTART.md
2. Try it out
3. README.md if you have questions

### Intermediate (Understanding How)

1. README.md
2. SETUP.md
3. PROJECT_SUMMARY.md (skim)
4. Look at popup.js and content.js

### Advanced (Modifying/Contributing)

1. All documentation
2. Study all code files
3. Review Piazza API calls
4. Test modifications
5. Contribute improvements

---

## 📞 Getting Help

1. **Check documentation first**

   - Most questions answered in README.md or SETUP.md

2. **Look for similar issues**

   - Check existing GitHub issues

3. **Provide details when asking**

   - Chrome version
   - Error messages
   - Steps to reproduce
   - Console logs

4. **Try debugging**
   - Right-click extension → Inspect popup
   - Check Console for errors
   - Monitor Network tab

---

## 🌟 What's Next?

After successful setup:

- Try exporting different classes
- Check out [FEATURES.md](FEATURES.md) for future enhancements
- Consider contributing improvements
- Share feedback

---

## 📦 Complete File List

```
piazzaToPDF/
├── manifest.json           # Extension config
├── popup.html             # UI
├── popup.js               # UI logic
├── content.js             # API interaction
├── background.js          # Service worker
├── styles.css             # Styling
├── generate-icons.html    # Icon generator
├── README.md             # Main docs
├── QUICKSTART.md         # Quick start
├── SETUP.md              # Setup guide
├── FEATURES.md           # Features
├── PROJECT_SUMMARY.md    # Technical overview
├── CHANGELOG.md          # Version history
├── INDEX.md              # This file
├── LICENSE               # MIT License
└── .gitignore            # Git ignore
```

Plus (when generated):

```
├── icon16.png            # 16x16 icon
├── icon48.png            # 48x48 icon
└── icon128.png           # 128x128 icon
```

---

**Version**: 1.0.0  
**Last Updated**: 2025-10-17  
**Status**: Production Ready ✅
