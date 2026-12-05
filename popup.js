document.addEventListener("DOMContentLoaded", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const url = tab.url;
  const problemSlug = url.substring(30, url.length-13);
  const neetCodeUrl = "https://neetcode.io/solutions/" + problemSlug;
  document.getElementById("openTab").addEventListener("click", () => {
    chrome.tabs.create({
      url: neetCodeUrl
    });
  });
});
