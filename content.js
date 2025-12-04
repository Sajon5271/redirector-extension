// Content script to handle YouTube SPA navigation
// Redirects /shorts/ URLs to /watch?v= format

(function() {
  'use strict';

  let lastUrl = location.href;

  // Function to check and redirect if URL is a Shorts URL
  function checkAndRedirect() {
    const currentUrl = location.href;

    // Only process if URL has changed
    if (currentUrl !== lastUrl) {
      lastUrl = currentUrl;

      // Check if current URL is a YouTube Shorts URL
      const shortsMatch = currentUrl.match(/^https:\/\/www\.youtube\.com\/shorts\/([^/?]+)(.*)$/);

      if (shortsMatch) {
        const videoId = shortsMatch[1];
        const queryParams = shortsMatch[2];
        const newUrl = `https://www.youtube.com/watch?v=${videoId}${queryParams}`;

        // Replace the current URL (don't add to history)
        window.location.replace(newUrl);
      }
    }
  }

  // Check immediately on load
  checkAndRedirect();

  // Method 1: Watch for URL changes using MutationObserver
  // YouTube updates the page without full reload, so we watch for DOM changes
  const observer = new MutationObserver(function() {
    checkAndRedirect();
  });

  // Start observing when the body is available
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    // If body isn't ready yet, wait for it
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    });
  }

  // Method 2: Listen for popstate events (back/forward buttons)
  window.addEventListener('popstate', function() {
    checkAndRedirect();
  });

  // Method 3: Intercept pushState and replaceState
  // YouTube uses these to navigate without page reload
  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function() {
    originalPushState.apply(this, arguments);
    checkAndRedirect();
  };

  history.replaceState = function() {
    originalReplaceState.apply(this, arguments);
    checkAndRedirect();
  };

  // Method 4: Fallback polling (checks every 500ms)
  // This ensures we catch any URL changes even if other methods fail
  setInterval(checkAndRedirect, 500);

})();
