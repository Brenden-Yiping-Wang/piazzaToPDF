# Feature Documentation

## Current Features

### ✅ Implemented

1. **Full Post Extraction**

   - Extracts all posts from a Piazza class
   - Includes post number, subject, content, metadata
   - Preserves folder/tag information

2. **Authentication**

   - Uses existing Piazza session cookies
   - No login credentials needed
   - Works seamlessly with your current session

3. **Progress Tracking**

   - Real-time progress bar
   - Shows current/total posts being processed
   - Percentage completion indicator

4. **PDF Generation**

   - Client-side PDF generation using jsPDF
   - Automatic download
   - Formatted output with proper spacing

5. **Error Handling**

   - Clear error messages
   - Graceful failure for individual posts
   - Rate limiting prevention with delays

6. **User Interface**
   - Clean, modern design
   - Status indicators
   - Responsive feedback

## Potential Future Enhancements

### 🔮 Ideas for V2

1. **Filtering Options**

   ```javascript
   - Filter by post type (questions only, notes only)
   - Filter by date range
   - Filter by folder
   - Filter by tags (unresolved, instructor-note, etc.)
   - Include/exclude instructor answers
   - Include/exclude follow-ups
   ```

2. **Export Formats**

   ```javascript
   - JSON export
   - Markdown export
   - HTML export
   - CSV (metadata only)
   ```

3. **Content Options**

   ```javascript
   - Include follow-up discussions
   - Include instructor/student answers
   - Include embedded images (if possible)
   - Full content (no truncation)
   - Summary only
   ```

4. **PDF Customization**

   ```javascript
   - Choose font size
   - Include/exclude metadata
   - Custom page margins
   - Table of contents
   - Hyperlinked index
   - Search functionality in PDF
   ```

5. **Advanced Features**

   ```javascript
   - Search within posts before export
   - Bulk export multiple classes
   - Schedule automatic exports
   - Export statistics dashboard
   - LaTeX rendering in PDF
   - Syntax highlighting for code blocks
   ```

6. **Performance**

   ```javascript
   - Parallel requests (careful with rate limiting)
   - Caching for re-exports
   - Resume interrupted exports
   - Background processing
   ```

7. **UI Improvements**
   ```javascript
   - Dark mode
   - Preview before download
   - Options page for settings
   - Export history
   ```

## Implementation Notes

### For Filtering (Example)

To add post type filtering, you would:

1. Add checkboxes to `popup.html`:

```html
<div class="filter-section">
  <label
    ><input type="checkbox" id="include-questions" checked /> Questions</label
  >
  <label><input type="checkbox" id="include-notes" checked /> Notes</label>
</div>
```

2. Update `popup.js` to pass filter options:

```javascript
const filters = {
  includeQuestions: document.getElementById("include-questions").checked,
  includeNotes: document.getElementById("include-notes").checked,
};
```

3. Update `content.js` to filter posts:

```javascript
posts = posts.filter((post) => {
  if (post.type === "question" && !filters.includeQuestions) return false;
  if (post.type === "note" && !filters.includeNotes) return false;
  return true;
});
```

### For Including Follow-ups (Example)

To include follow-up discussions:

1. Modify extraction in `content.js`:

```javascript
const post = await fetchPost(networkId, cid);
if (post) {
  posts.push({
    // ... existing fields ...
    followups:
      post.children?.map((child) => ({
        subject: child.subject,
        content: child.content,
        created: child.created,
        replies: child.children || [],
      })) || [],
  });
}
```

2. Update PDF generation in `popup.js`:

```javascript
// After main post content
if (post.followups && post.followups.length > 0) {
  doc.setFontSize(10);
  doc.text(`Follow-ups (${post.followups.length}):`, margin, yPosition);
  yPosition += 7;

  post.followups.forEach((followup, idx) => {
    doc.setFontSize(9);
    doc.text(
      `  ${idx + 1}. ${stripHtml(followup.subject)}`,
      margin + 5,
      yPosition
    );
    yPosition += 5;
  });
}
```

### For JSON Export (Example)

Add alternative export format:

```javascript
function exportToJSON(posts, networkId) {
  const data = {
    networkId: networkId,
    exportDate: new Date().toISOString(),
    totalPosts: posts.length,
    posts: posts,
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `piazza_export_${networkId}_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
```

## Contributing

If you'd like to implement any of these features:

1. Fork the repository
2. Create a feature branch
3. Implement the feature
4. Test thoroughly
5. Submit a pull request

## Technical Considerations

### Rate Limiting

- Piazza may rate limit requests
- Current implementation uses 50ms delay between posts
- Adjust if experiencing issues

### Memory

- Large classes (500+ posts) may use significant memory
- Consider pagination for very large exports

### Browser Compatibility

- Manifest V3 is Chrome/Edge only
- Firefox would need Manifest V2 version
- Safari would need complete rewrite

### API Changes

- Piazza's internal API is undocumented
- Future changes may break functionality
- Monitor for API changes

## Known Limitations

1. **Content Truncation**: Long posts are truncated in PDF to save space
2. **LaTeX/Math**: Mathematical notation may not render correctly
3. **Images**: Embedded images are not included in export
4. **Code Blocks**: Syntax highlighting is lost
5. **Private Posts**: Only exports posts visible to your account
6. **Deleted Posts**: Cannot retrieve deleted content
7. **Real-time**: Export is snapshot at time of extraction

## Performance Benchmarks

Estimated times (will vary based on connection and post complexity):

- 10 posts: ~5 seconds
- 50 posts: ~15 seconds
- 100 posts: ~30 seconds
- 500 posts: ~3-5 minutes
- 1000 posts: ~5-10 minutes

## Support

For bugs or feature requests:

1. Check existing issues
2. Create detailed bug report
3. Include Chrome version, OS, error messages
4. Provide example class (if possible)
