// Get DOM elements
const exportBtn = document.getElementById("export-btn");
const statusDiv = document.getElementById("status");
const errorDiv = document.getElementById("error");
const progressContainer = document.getElementById("progress-container");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

// Update status message
function updateStatus(message, type = "default") {
  statusDiv.className = `status ${type}`;
  statusDiv.innerHTML = `<p>${message}</p>`;
}

// Update progress
function updateProgress(current, total) {
  const percentage = Math.round((current / total) * 100);
  progressFill.style.width = `${percentage}%`;
  progressText.textContent = `${percentage}% (${current}/${total} posts)`;
}

// Show error
function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
}

// Hide error
function hideError() {
  errorDiv.classList.add("hidden");
}

// Check if on Piazza page
async function checkPiazzaPage() {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    return tab.url && tab.url.includes("piazza.com");
  } catch (error) {
    return false;
  }
}

// Extract network ID from URL
function extractNetworkId(url) {
  const match = url.match(/piazza\.com\/class\/([a-z0-9]+)/i);
  return match ? match[1] : null;
}

// Export to PDF
async function exportToPDF() {
  try {
    hideError();
    exportBtn.disabled = true;
    progressContainer.classList.remove("hidden");
    updateStatus("Checking Piazza page...", "loading");

    // Check if on Piazza page
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    if (!tab.url || !tab.url.includes("piazza.com/class")) {
      throw new Error("Please navigate to a Piazza class page first");
    }

    const networkId = extractNetworkId(tab.url);
    if (!networkId) {
      throw new Error(
        "Could not extract network ID from URL. Make sure you are on a class page."
      );
    }

    updateStatus("Fetching posts...", "loading");

    // Show progress bar immediately
    progressContainer.classList.remove("hidden");
    updateProgress(0, 100); // Show 0% to start

    // Get filter option
    const instructorOnly = document.getElementById("instructor-only").checked;

    // Send message to content script to start extraction
    let response;
    try {
      response = await chrome.tabs.sendMessage(tab.id, {
        action: "extractPosts",
        networkId: networkId,
        instructorOnly: instructorOnly,
      });
    } catch (error) {
      console.error("Message sending error:", error);
      // If content script not loaded, try injecting it
      if (error.message.includes("Receiving end does not exist")) {
        throw new Error(
          "Content script not loaded. Please refresh the Piazza page and try again."
        );
      }
      throw error;
    }

    if (response.error) {
      throw new Error(response.error);
    }

    updateStatus("Generating PDF...", "loading");
    updateProgress(response.posts.length, response.posts.length);

    // Generate PDF using jsPDF
    await generatePDF(response.posts, networkId);

    updateStatus("PDF generated successfully! ✓", "success");

    setTimeout(() => {
      exportBtn.disabled = false;
      progressContainer.classList.add("hidden");
      updateStatus("Ready to export Piazza questions");
    }, 2000);
  } catch (error) {
    console.error("Export error:", error);
    showError(error.message || "An error occurred during export");
    updateStatus("Export failed", "default");
    exportBtn.disabled = false;
    progressContainer.classList.add("hidden");
  }
}

// Generate PDF from posts
async function generatePDF(posts, networkId) {
  // jsPDF is now loaded locally via script tag in popup.html
  if (typeof window.jspdf === "undefined") {
    throw new Error("jsPDF library not loaded. Please reload the extension.");
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Add title page
  doc.setFontSize(24);
  doc.text("Piazza Questions Export", 105, 30, { align: "center" });
  doc.setFontSize(12);
  doc.text(`Network ID: ${networkId}`, 105, 45, { align: "center" });
  doc.text(`Total Posts: ${posts.length}`, 105, 55, { align: "center" });
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 105, 65, {
    align: "center",
  });

  let yPosition = 90;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;
  const maxWidth = 170;

  // Helper function to strip HTML tags and decode entities
  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  }

  // Process each post
  posts.forEach((post, index) => {
    // Check if we need a new page
    if (yPosition > pageHeight - 50) {
      doc.addPage();
      yPosition = 20;
    }

    // Post number
    doc.setFontSize(10);
    doc.setFont(undefined, "normal");
    doc.setTextColor(100);
    doc.text(`@${post.nr}`, margin, yPosition);
    doc.setTextColor(0);
    yPosition += 7;

    // Title (bold and larger)
    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    const title = stripHtml(post.title || "No title");
    const titleLines = doc.splitTextToSize(title, maxWidth);
    doc.text(titleLines, margin, yPosition);
    yPosition += titleLines.length * 7 + 3;

    // Question
    doc.setFontSize(11);
    doc.setFont(undefined, "normal");
    doc.setTextColor(50);
    doc.text("Question:", margin, yPosition);
    doc.setTextColor(0);
    yPosition += 6;

    doc.setFontSize(10);
    const question = stripHtml(post.question || "No question");
    const questionLines = doc.splitTextToSize(question, maxWidth);
    doc.text(questionLines, margin, yPosition);
    yPosition += questionLines.length * 5 + 5;

    // Instructor Answer
    if (post.instructorAnswer) {
      doc.setFontSize(11);
      doc.setFont(undefined, "bold");
      doc.setTextColor(0, 100, 0); // Green
      doc.text("Instructor Answer:", margin, yPosition);
      doc.setTextColor(0);
      yPosition += 6;

      doc.setFont(undefined, "normal");
      doc.setFontSize(10);
      const iAnswer = stripHtml(post.instructorAnswer);
      const iAnswerLines = doc.splitTextToSize(iAnswer, maxWidth);
      doc.text(iAnswerLines, margin, yPosition);
      yPosition += iAnswerLines.length * 5 + 5;
    }

    // Student Answer
    if (post.studentAnswer) {
      doc.setFontSize(11);
      doc.setFont(undefined, "bold");
      doc.setTextColor(0, 0, 200); // Blue
      doc.text("Student Answer:", margin, yPosition);
      doc.setTextColor(0);
      yPosition += 6;

      doc.setFont(undefined, "normal");
      doc.setFontSize(10);
      const sAnswer = stripHtml(post.studentAnswer);
      const sAnswerLines = doc.splitTextToSize(sAnswer, maxWidth);
      doc.text(sAnswerLines, margin, yPosition);
      yPosition += sAnswerLines.length * 5 + 5;
    }

    // Draw separator line
    doc.setDrawColor(200);
    doc.line(margin, yPosition, 190, yPosition);
    yPosition += 10;
  });

  // Save PDF
  const fileName = `piazza_export_${networkId}_${Date.now()}.pdf`;
  doc.save(fileName);
}

// Listen for progress updates from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "progress") {
    updateProgress(request.current, request.total);
  }
});

// Event listeners
exportBtn.addEventListener("click", exportToPDF);

// Check if on Piazza page on load
(async () => {
  const onPiazza = await checkPiazzaPage();
  if (!onPiazza) {
    updateStatus("Not on a Piazza page");
    exportBtn.disabled = true;
  }
})();
