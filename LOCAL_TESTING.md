# Local Testing Guide - YouTube Ultra Focus Extension

## Quick Setup

### 1. Build the Extension
The extension is already built and ready. The `dist/` directory contains all the necessary files.

### 2. Load Extension in Chrome

1. **Open Chrome** and go to `chrome://extensions/`
2. **Enable Developer Mode** (toggle in the top right corner)
3. **Click "Load unpacked"**
4. **Select the `youtube-ultra-focus` folder** (the entire project folder)
5. The extension should appear in your extensions list

### 3. Test the Extension

1. **Go to YouTube** (https://www.youtube.com)
2. **Click the extension icon** in your Chrome toolbar
3. **Toggle the focus mode** on/off
4. **Observe the changes** on YouTube pages

## What to Test

### Homepage Testing
- Navigate to YouTube homepage
- Toggle focus mode ON
- Verify that the video feed is hidden
- Verify that navigation links are cleaned up

### Search Results Testing
- Search for any video on YouTube
- Toggle focus mode ON
- Verify that "For You" sections are hidden
- Verify only video results are shown

### Watch Page Testing
- Open any YouTube video
- Toggle focus mode ON
- Verify that recommendations sidebar is hidden
- Verify that comments section is hidden
- Verify that autoplay is disabled

### Popup Interface Testing
- Click the extension icon
- Verify the toggle switch works
- Verify the status display updates
- Verify the reload notice appears when toggling

## Troubleshooting

### Extension Not Loading
- Make sure you selected the entire `youtube-ultra-focus` folder
- Check that `manifest.json` is in the root of the selected folder
- Verify Developer Mode is enabled

### Extension Not Working
- Check the browser console for errors
- Verify the extension is enabled in `chrome://extensions/`
- Try refreshing the YouTube page after toggling

### Build Issues
- Run `npm run build` to rebuild the extension
- Check that all files are present in the `dist/` directory

## Files Structure for Loading
```
youtube-ultra-focus/
├── manifest.json      (required)
├── dist/             (built files)
│   ├── content.js
│   ├── popup.js
│   ├── storage.js
│   └── popup.html
└── icons/            (extension icons)
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Expected Behavior

### Focus Mode ON
- YouTube homepage: Clean, minimal interface
- Search results: Only video results visible
- Watch page: Video only, no distractions
- Popup: Shows "Focus Mode: Enabled"

### Focus Mode OFF
- YouTube homepage: Normal YouTube interface
- Search results: All sections visible
- Watch page: Full YouTube interface with recommendations
- Popup: Shows "Focus Mode: Disabled"

## Development Notes

- The extension uses `chrome.storage.sync` to persist settings
- All changes are applied via content scripts
- The popup provides immediate feedback
- Settings persist across browser sessions

---

**Ready to test!** Load the extension and start exploring YouTube with focus mode. 