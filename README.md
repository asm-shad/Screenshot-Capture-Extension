# Screenshot Capture

A browser extension that lets you take screenshots of the current tab with a keyboard shortcut.

## Overview

This extension allows you to quickly capture a screenshot of the visible portion of your current browser tab using a keyboard shortcut. The screenshot opens in a new tab where you can preview and download it.

## Features

- **Keyboard shortcut** - Press `Ctrl+Shift+S` to capture a screenshot
- **Instant preview** - Screenshot opens automatically in a new tab
- **One-click download** - Save screenshots as PNG files with timestamped names
- **No extra permissions** - Uses only activeTab permission (no full tab access needed)

## How It Works

1. Press the keyboard shortcut (`Ctrl+Shift+S`)
2. Extension captures the visible area of the current tab
3. Screenshot is stored temporarily
4. A new tab opens showing the screenshot
5. Click the download button to save it to your computer

## File Structure

screenshot-capture/
├── manifest.json
├── background.js
├── screenshot.html
├── screenshot.js
├── screenshot.css
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png


## Usage

1. Install the extension in your browser
2. Navigate to any webpage
3. Press `Ctrl+Shift+S` (Windows/Linux) or `Cmd+Shift+S` (Mac)
4. A new tab opens with your screenshot
5. Click the **Download** button to save the image

