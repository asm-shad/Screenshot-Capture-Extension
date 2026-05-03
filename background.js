// Listen for keyboard shortcut command
chrome.commands.onCommand.addListener(async (command) => {
  if (command === "take-screenshot") {
    console.log("Taking screenshot...");
    
    try {
      // Capture visible tab as data URL
      const screenshotDataUrl = await chrome.tabs.captureVisibleTab();
      
      // Store screenshot in local storage
      await chrome.storage.local.set({ screenshot: screenshotDataUrl });
      
      // Open the screenshot viewer page
      const viewerUrl = chrome.runtime.getURL("screenshot.html");
      await chrome.tabs.create({ url: viewerUrl });
      
      console.log("Screenshot captured successfully!");
    } catch (error) {
      console.error("Failed to capture screenshot:", error);
    }
  }
});

// Optional: Also handle toolbar icon click
chrome.action.onClicked.addListener(async (tab) => {
  console.log("Toolbar icon clicked - taking screenshot...");
  
  try {
    const screenshotDataUrl = await chrome.tabs.captureVisibleTab();
    await chrome.storage.local.set({ screenshot: screenshotDataUrl });
    const viewerUrl = chrome.runtime.getURL("screenshot.html");
    await chrome.tabs.create({ url: viewerUrl });
  } catch (error) {
    console.error("Failed to capture screenshot:", error);
  }
});

console.log("Screenshot Capture background service worker loaded!");