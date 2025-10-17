// Background service worker for Piazza to PDF extension

// Listen for messages from content script and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "progress") {
    // Forward progress updates to all popup windows
    // Try to send to popup (it might not be open)
    chrome.runtime.sendMessage(request).catch(() => {
      // Ignore error if popup is closed
    });
  }

  // Handle cookie requests from content script
  if (request.action === "getCookie") {
    if (typeof chrome.cookies === "undefined") {
      console.error("chrome.cookies is undefined!");
      sendResponse({ error: "chrome.cookies API not available" });
      return true;
    }

    chrome.cookies.get(
      {
        url: request.url,
        name: request.name,
      },
      (cookie) => {
        if (chrome.runtime.lastError) {
          console.error("Cookie error:", chrome.runtime.lastError);
          sendResponse({ error: chrome.runtime.lastError.message });
        } else {
          sendResponse({ value: cookie?.value || null });
        }
      }
    );
    return true; // Keep the message channel open for async response
  }

  return true;
});

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // This will automatically open the popup since we defined default_popup in manifest
});
