# Debugging Guide

## Step-by-Step Debugging Process

### Step 1: Reload the Extension

1. Go to `chrome://extensions/`
2. Find "Piazza to PDF Exporter"
3. Click the **reload icon** (circular arrow)

### Step 2: Check Content Script Loaded

1. Go to your Piazza class page (e.g., `https://piazza.com/class/xyz123`)
2. **Right-click anywhere on the page** → Select **"Inspect"**
3. Go to the **Console** tab
4. Look for these messages:
   ```
   Piazza to PDF content script loaded
   Current URL: https://piazza.com/class/...
   Content script ready to receive messages
   ```

**If you DON'T see these messages:**

- The content script isn't loading
- Check `manifest.json` - content_scripts section
- Make sure you're on `piazza.com/class/...` (not just `piazza.com`)
- Try refreshing the page

### Step 3: Check Popup Console

1. Click the extension icon (DO NOT close it)
2. **Right-click on the popup** → Select **"Inspect"**
3. A new DevTools window opens for the popup
4. Go to the **Console** tab

### Step 4: Try Export Again

With both consoles open (page console + popup console):

1. In the popup, click "Export to PDF"
2. Watch BOTH consoles for messages

**In the page console, you should see:**

```
Message received in content script: {action: "extractPosts", networkId: "..."}
Starting post extraction for network: xyz123
Session cookie found: YES
Cookie value length: 40
Found X posts
```

**In the popup console, you should see:**

```
Export error: ... (if any error occurs)
```

### Step 5: Common Issues & Solutions

#### Issue 1: "Receiving end does not exist"

**Cause:** Content script not loaded on the page

**Solutions:**

1. Refresh the Piazza page
2. Reload the extension
3. Make sure you're on a class page URL: `piazza.com/class/[id]`
4. Check if content script is in the console (Step 2)

#### Issue 2: "Not logged in to Piazza"

**Cause:** Can't access session cookie

**Debug:**

1. In the page console, check if you see: "Session cookie found: YES"
2. If NO, check cookies manually:
   ```javascript
   // Run this in page console:
   chrome.cookies.get(
     { url: "https://piazza.com", name: "session_id" },
     (cookie) => {
       console.log("Cookie:", cookie);
     }
   );
   ```

**Solutions:**

1. Make sure you're logged in to Piazza
2. Try logging out and back in
3. Clear cookies and log in again

#### Issue 3: "Could not extract network ID"

**Cause:** URL format not recognized

**Check:**

- URL should be: `https://piazza.com/class/[network_id]`
- NOT: `https://piazza.com` (homepage)
- NOT: `https://piazza.com/account` (settings)

**Solution:** Navigate to your class page

#### Issue 4: API Request Fails

**Debug in page console:**

```javascript
// Test if you can fetch the feed
fetch("https://piazza.com/logic/api?method=network.get_my_feed&aid=test123", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  credentials: "include",
  body: JSON.stringify({
    method: "network.get_my_feed",
    params: {
      nid: "YOUR_NETWORK_ID",
      limit: 10,
      offset: 0,
      sort: "updated",
    },
  }),
})
  .then((r) => r.json())
  .then((d) => console.log("Feed response:", d))
  .catch((e) => console.error("Feed error:", e));
```

Replace `YOUR_NETWORK_ID` with your class ID from the URL.

### Step 6: Check Network Requests

1. With page DevTools open, go to **Network** tab
2. Click "Export to PDF"
3. Look for requests to `piazza.com/logic/api`
4. Click on them to see:
   - Request headers
   - Response
   - Status code

**Look for:**

- Status 200 = Good
- Status 401/403 = Authentication issue
- Status 500 = Server error

### Step 7: Manual Cookie Check

In the page console, run:

```javascript
// Check all Piazza cookies
chrome.cookies.getAll({ domain: "piazza.com" }, (cookies) => {
  console.log("All Piazza cookies:", cookies);
  cookies.forEach((c) =>
    console.log(`${c.name}: ${c.value.substring(0, 10)}...`)
  );
});
```

You should see:

- `session_id`
- `piazza_session`
- `last_piaz_user`

### Step 8: Test Content Script Communication

In the page console, run:

```javascript
// Test if message listener is working
chrome.runtime.sendMessage({ test: "ping" }, (response) => {
  console.log("Message test response:", response);
});
```

### Checklist

- [ ] Extension reloaded after code changes
- [ ] On correct URL: `piazza.com/class/[id]`
- [ ] Content script logs visible in page console
- [ ] Logged in to Piazza (can see posts on page)
- [ ] Both consoles open (page + popup)
- [ ] Session cookie exists (check Step 7)

## Get Help

If still stuck, provide:

1. **Chrome version**: `chrome://version/`
2. **URL format**: (e.g., `piazza.com/class/abc123`)
3. **Console logs**: Copy from both consoles
4. **Network tab**: Screenshot of failed request
5. **Cookies**: List of cookie names (not values)

## Quick Test Script

Run this in the **page console** to test everything:

```javascript
(async function testExtension() {
  console.log("=== Extension Debug Test ===");

  // Check URL
  console.log("1. Current URL:", window.location.href);
  const match = window.location.href.match(/piazza\.com\/class\/([a-z0-9]+)/i);
  console.log("2. Network ID:", match ? match[1] : "NOT FOUND");

  // Check cookies
  const cookie = await chrome.cookies.get({
    url: "https://piazza.com",
    name: "session_id",
  });
  console.log("3. Session cookie:", cookie ? "EXISTS" : "MISSING");

  // Check content script
  console.log(
    "4. Content script loaded:",
    typeof generateNonce === "function" ? "YES" : "NO"
  );

  // Test API (if cookie exists)
  if (cookie) {
    try {
      const response = await fetch(
        "https://piazza.com/logic/api?method=network.get_my_feed&aid=test",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "CSRF-Token": cookie.value,
          },
          credentials: "include",
          body: JSON.stringify({
            method: "network.get_my_feed",
            params: {
              nid: match[1],
              limit: 1,
              offset: 0,
              sort: "updated",
            },
          }),
        }
      );
      const data = await response.json();
      console.log("5. API test:", response.ok ? "SUCCESS" : "FAILED");
      console.log("   Response:", data);
    } catch (error) {
      console.log("5. API test: ERROR", error);
    }
  }

  console.log("=== Test Complete ===");
})();
```

This will show you exactly what's working and what's not!
