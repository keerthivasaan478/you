# Debug Guide - YouTube Ultra Focus Extension

## Quick Debugging Steps

### 1. Check Extension Status
1. Go to `chrome://extensions/`
2. Find "YouTube Ultra Focus" in the list
3. Make sure it's **enabled** (toggle should be ON)
4. Check for any error messages

### 2. Check Browser Console
1. Go to YouTube (https://www.youtube.com)
2. Open Developer Tools (F12)
3. Go to Console tab
4. Look for any error messages related to the extension
5. You should see logs like "YouTube Focus Mode initialized" if working

### 3. Test the Popup
1. Click the extension icon in your toolbar
2. You should see a popup with a toggle switch
3. The toggle should show "Focus Mode: Enabled" by default
4. Try toggling it on/off

### 4. Force Reload
1. After toggling the extension, refresh the YouTube page
2. The changes should take effect immediately

## Common Issues & Solutions

### Issue: Extension Not Loading
**Symptoms**: Extension doesn't appear in chrome://extensions/
**Solution**: 
- Make sure you selected the entire `youtube-ultra-focus` folder
- Verify `manifest.json` is in the root folder
- Enable Developer Mode

### Issue: Extension Loaded But Not Working
**Symptoms**: Extension appears but YouTube looks normal
**Solution**:
- Check browser console for errors
- Try refreshing the YouTube page
- Verify the extension is enabled in chrome://extensions/

### Issue: Popup Not Working
**Symptoms**: Clicking extension icon does nothing
**Solution**:
- Check if popup.html is in the dist/ folder
- Verify manifest.json points to correct popup file
- Reload the extension

### Issue: Content Script Not Running
**Symptoms**: No console logs from extension
**Solution**:
- Check if content.js is in the dist/ folder
- Verify manifest.json content_scripts section
- Reload the extension

## Manual Testing Steps

### Step 1: Verify Extension Loading
```javascript
// In browser console on YouTube
console.log('Extension test');
// Should see extension logs if working
```

### Step 2: Check Storage
```javascript
// In browser console
chrome.storage.sync.get(['appSettings'], function(result) {
  console.log('Current settings:', result);
});
```

### Step 3: Test Content Script
```javascript
// In browser console
// Try manually hiding elements
document.querySelectorAll('ytd-rich-grid-renderer').forEach(el => {
  el.style.display = 'none';
});
```

## Expected Console Output

When working correctly, you should see:
```
YouTube Focus Mode initialized
Focus mode enabled: true
Applied focus mode to homepage feed
Applied focus mode to navigation links
```

## If Still Not Working

1. **Rebuild the extension**:
   ```bash
   npm run build
   ```

2. **Reload the extension** in chrome://extensions/

3. **Clear browser cache** and reload YouTube

4. **Check file permissions** - make sure all files are readable

5. **Try a different browser** (Edge, Brave) to isolate the issue

## Contact Support

If none of the above works, please share:
- Browser version
- Any console errors
- Screenshot of chrome://extensions/ page
- Whether the popup appears when clicking the extension icon 