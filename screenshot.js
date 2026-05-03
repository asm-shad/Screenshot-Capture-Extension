// DOM elements
const imgElement = document.getElementById('screenshotImg');
const loadingMsg = document.getElementById('loadingMsg');
const downloadBtn = document.getElementById('downloadBtn');
const closeBtn = document.getElementById('closeBtn');

// Load screenshot from storage
chrome.storage.local.get(['screenshot'], (result) => {
  const screenshotDataUrl = result.screenshot;
  
  if (screenshotDataUrl) {
    // Display the image
    imgElement.src = screenshotDataUrl;
    imgElement.style.display = 'block';
    loadingMsg.style.display = 'none';
    
    // Setup download button
    downloadBtn.onclick = () => {
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `screenshot-${timestamp}.png`;
      
      // Create download link
      const link = document.createElement('a');
      link.href = screenshotDataUrl;
      link.download = filename;
      link.click();
    };
  } else {
    // No screenshot found
    loadingMsg.innerHTML = '<div class="error-message">❌ No screenshot found. Try taking one with Ctrl+Shift+S</div>';
    downloadBtn.disabled = true;
    downloadBtn.style.opacity = '0.5';
    downloadBtn.style.cursor = 'not-allowed';
  }
});

// Close tab button
closeBtn.onclick = () => {
  window.close();
};

// Optional: Also close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.close();
  }
});

console.log("Screenshot viewer loaded");