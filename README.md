# YouTube Shorts Redirector

A Chrome extension that automatically redirects YouTube Shorts URLs to regular YouTube watch URLs.

## Features

- **Automatic Redirection**: Converts `https://www.youtube.com/shorts/{video_id}` to `https://www.youtube.com/watch?v={video_id}`
- **SPA Navigation Support**: Works when clicking links within YouTube (handles Single Page Application navigation)
- **Full Page Navigation**: Also works when opening Shorts URLs in new tabs or typing URLs directly
- **Manifest V3**: Built using the latest Chrome extension standards
- **Lightweight**: Uses declarativeNetRequest API and content scripts for efficient redirection
- **No Background Scripts**: Minimal resource usage

## Example

When you visit:
```
https://www.youtube.com/shorts/Ir02lSLUmSQ
```

You'll be automatically redirected to:
```
https://www.youtube.com/watch?v=Ir02lSLUmSQ
```

## Installation

### Prerequisites

Before installing, you need to generate icon files:

1. Navigate to the `icons/` directory
2. Follow the instructions in `icons/README.md` to convert `icon.svg` to PNG files
3. Ensure you have these files:
   - `icons/icon16.png`
   - `icons/icon32.png`
   - `icons/icon48.png`
   - `icons/icon128.png`

### Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select the extension directory (the folder containing `manifest.json`)
5. The extension is now installed and active

## Project Structure

```
chrome-extension-for-youtube-shorts/
├── manifest.json          # Extension configuration (Manifest V3)
├── rules.json            # declarativeNetRequest rules for URL redirection
├── content.js            # Content script for SPA navigation handling
├── icons/                # Extension icons
│   ├── icon.svg         # Source SVG icon
│   ├── icon16.png       # 16x16 icon (needs to be generated)
│   ├── icon32.png       # 32x32 icon (needs to be generated)
│   ├── icon48.png       # 48x48 icon (needs to be generated)
│   ├── icon128.png      # 128x128 icon (needs to be generated)
│   └── README.md        # Icon generation instructions
└── README.md            # This file
```

## How It Works

The extension uses a **dual approach** to handle both full page navigations and SPA (Single Page Application) navigations:

### 1. Full Page Navigation (declarativeNetRequest API)

When you open a Shorts URL in a new tab or navigate directly:

1. **Pattern Matching**: Detects URLs matching `https://www.youtube.com/shorts/{video_id}`
2. **Regex Substitution**: Extracts the video ID and transforms to `https://www.youtube.com/watch?v={video_id}`
3. **Automatic Redirect**: Browser redirects before the page loads

### 2. SPA Navigation (Content Script)

When you click links within YouTube (which doesn't trigger full page reload):

1. **URL Monitoring**: Content script monitors URL changes using multiple methods:
   - MutationObserver (watches DOM changes)
   - History API interception (pushState/replaceState)
   - PopState events (back/forward buttons)
   - Polling fallback (every 500ms)
2. **Detection**: When a Shorts URL is detected, immediately redirect
3. **Seamless**: Uses `window.location.replace()` for smooth transition

### Technical Details

**declarativeNetRequest (Full Page Navigation):**
- **Regex Pattern**: `^https://www\.youtube\.com/shorts/([^/?]+)(.*)$`
- **Substitution**: `https://www.youtube.com/watch?v=\1\2`
- **Resource Types**: `main_frame` only

**Content Script (SPA Navigation):**
- **Runs At**: `document_start` (as early as possible)
- **Matches**: `*://*.youtube.com/*`
- **Methods**: Multiple redundant detection methods for reliability

**Permissions Required:**
- `declarativeNetRequest` - For URL interception
- `host_permissions` (`*://*.youtube.com/*`) - To run on YouTube

## Configuration

The redirection rules are defined in `rules.json`. You can modify this file to:

- Change the redirect pattern
- Add additional URL transformations
- Adjust priority of rules

## Permissions

This extension requires the following permissions:

- **declarativeNetRequest**: To redirect URLs on full page navigation
- **host_permissions** (`*://*.youtube.com/*`): To apply rules and run content script on YouTube
- **content_scripts**: To monitor and handle SPA navigation within YouTube

## Limitations

- Does not affect embedded Shorts in other websites
- Requires Chrome 88 or later (Manifest V3 support)
- Content script runs on all YouTube pages (minimal performance impact)

## Development

### Modify Redirection Rules

Edit `rules.json` to change how URLs are redirected:

```json
[
  {
    "id": 1,
    "priority": 1,
    "action": {
      "type": "redirect",
      "redirect": {
        "regexSubstitution": "https://www.youtube.com/watch?v=\\1\\2"
      }
    },
    "condition": {
      "regexFilter": "^https://www\\.youtube\\.com/shorts/([^/?]+)(.*)$",
      "resourceTypes": ["main_frame"]
    }
  }
]
```

### Testing

1. Make changes to the extension files
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test by navigating to a YouTube Shorts URL

## Troubleshooting

### Extension Not Working

- Ensure the extension is enabled in `chrome://extensions/`
- Check that all icon PNG files are present
- Verify you have Chrome 88 or later
- Try reloading the extension

### Icons Not Showing

- Make sure you've generated PNG files from the SVG template
- Check that PNG files are in the `icons/` directory with correct names
- Reload the extension after adding icons

## License

This project is provided as-is for personal use.

## Contributing

Feel free to submit issues or pull requests for improvements.
