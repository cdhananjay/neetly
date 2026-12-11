# neetly

A browser extension for direct NeetCode.io solutions for every LeetCode problem.

## Installation

Chromium and Firefox both define background workers / scripts differently, hence there are two manifest in the project.

**For Chromium based browsers:**
```bash 
cp manifest.chrome.json manifest.json
```
Then go to [chrome://extensions/](chrome://extensions/), enable developer mode and load the folder unpacked.

**For Firefox based browsers:**

Download directly from [addons.mozilla.org/en-US/firefox/addon/neetly/](https://addons.mozilla.org/en-US/firefox/addon/neetly/)

OR setup locally:

```bash
cp manifest.firefox.json manifest.json
```

Then go to [about:debugging#/runtime/this-firefox](about:debugging#/runtime/this-firefox) and load as temporary add-on, select the created `manifest.json`.

## How to use

The extension works only on `leetcode.com/problems/*` pages. Just click on the extension icon, it will open the required NeetCode.io solution in a new tab.

<img src="usage.gif">
