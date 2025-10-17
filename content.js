// Content script for Piazza page interaction

// Generate a nonce for API requests (similar to the Python implementation)
function generateNonce() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Get CSRF token from cookies via background script
async function getCsrfToken() {
  try {
    // Content scripts can't access chrome.cookies directly
    // We need to ask the background script to get it for us
    const response = await chrome.runtime.sendMessage({
      action: "getCookie",
      url: "https://piazza.com",
      name: "session_id",
    });

    if (response?.error) {
      console.error("Background script error:", response.error);
      return null;
    }

    return response?.value || null;
  } catch (error) {
    console.error("Error getting CSRF token:", error);
    console.error("Error details:", error.message, error.stack);
    return null;
  }
}

// Fetch feed to get all post IDs
async function fetchFeed(networkId) {
  const nonce = generateNonce();
  const csrfToken = await getCsrfToken();

  if (!csrfToken) {
    throw new Error("Not logged in to Piazza. Please log in first.");
  }

  const url = `https://piazza.com/logic/api?method=network.get_my_feed&aid=${nonce}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CSRF-Token": csrfToken,
    },
    credentials: "include",
    body: JSON.stringify({
      method: "network.get_my_feed",
      params: {
        nid: networkId,
        limit: 999999,
        offset: 0,
        sort: "updated",
      },
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch feed: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data.result;
}

// Fetch individual post with retry on rate limit
async function fetchPost(networkId, cid, retryCount = 0) {
  const nonce = generateNonce();
  const csrfToken = await getCsrfToken();

  const url = `https://piazza.com/logic/api?method=content.get&aid=${nonce}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CSRF-Token": csrfToken,
    },
    credentials: "include",
    body: JSON.stringify({
      method: "content.get",
      params: {
        nid: networkId,
        cid: cid,
      },
    }),
  });

  if (!response.ok) {
    console.warn(`Failed to fetch post ${cid}: ${response.status}`);
    return null;
  }

  const data = await response.json();

  if (data.error) {
    // Check if it's a rate limit error
    if (data.error.includes("too fast") && retryCount < 3) {
      // Wait 4 seconds when rate limited
      await new Promise((resolve) => setTimeout(resolve, 4000));
      return fetchPost(networkId, cid, retryCount + 1); // Retry
    }
    console.warn(`Error fetching post ${cid}:`, data.error);
    return null;
  }

  return data.result;
}

// Extract all posts
async function extractAllPosts(
  networkId,
  progressCallback,
  instructorOnly = false
) {
  try {
    // Get feed with all post IDs
    const feed = await fetchFeed(networkId);

    if (!feed || !feed.feed) {
      throw new Error("Failed to retrieve feed data");
    }

    const postIds = feed.feed.map((post) => post.id);

    if (postIds.length === 0) {
      throw new Error("No posts found in this class");
    }

    // Fetch all posts with smart rate limiting
    const posts = [];
    for (let i = 0; i < postIds.length; i++) {
      const cid = postIds[i];

      if (progressCallback) {
        progressCallback(i + 1, postIds.length);
      }

      try {
        const post = await fetchPost(networkId, cid);
        if (post) {
          // Extract title, question, and answers
          const title = post.history?.[0]?.subject || "No subject";
          const question = post.history?.[0]?.content || "No content";

          // Find instructor and student answers
          const instructorAnswer = post.children?.find(
            (child) => child.type === "i_answer"
          );
          const studentAnswer = post.children?.find(
            (child) => child.type === "s_answer"
          );

          const instructorAnswerContent =
            instructorAnswer?.history?.[0]?.content || null;

          // If filtering for instructor answers only, skip posts without them
          if (instructorOnly && !instructorAnswerContent) {
            // Don't add to posts array, just continue to next iteration
          } else {
            // Add post to results
            posts.push({
              nr: post.nr,
              type: post.type,
              title: title,
              question: question,
              instructorAnswer: instructorAnswerContent,
              studentAnswer: studentAnswer?.history?.[0]?.content || null,
              created: post.created,
              folders: post.folders || [],
              unique_views: post.unique_views || 0,
            });
          }
        }
      } catch (error) {
        console.error(`Error fetching post ${cid}:`, error);
        // Continue with other posts
      }

      // Small delay between requests to be respectful
      await new Promise((resolve) => setTimeout(resolve, 50));
    }

    return posts;
  } catch (error) {
    console.error("Error extracting posts:", error);
    throw error;
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extractPosts") {
    // Use async function to handle the extraction
    (async () => {
      try {
        const posts = await extractAllPosts(
          request.networkId,
          (current, total) => {
            // Send progress updates
            chrome.runtime
              .sendMessage({
                action: "progress",
                current: current,
                total: total,
              })
              .catch(() => {
                // Ignore errors if popup is closed
              });
          },
          request.instructorOnly || false
        );

        sendResponse({ posts: posts });
      } catch (error) {
        console.error("Extraction error:", error);
        sendResponse({ error: error.message });
      }
    })();

    // Return true to indicate we'll send response asynchronously
    return true;
  }
});
