// Content scripts are classic scripts; load the ES module entry dynamically.
import(chrome.runtime.getURL('src/content/main.js'));
