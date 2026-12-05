document.addEventListener("DOMContentLoaded", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const btn = document.getElementById("openTab");
  const url = tab.url;
  if (url == undefined) {
    btn.disabled = true;
    btn.innerText = "Invalid Url";
    return;
  }
  const isValidUrl = url.startsWith("https://leetcode.com/problems/");
  if (!isValidUrl) {
    btn.disabled = true;
    btn.innerText = "Invalid Url";
    return;
  }
  const problemSlug = url.substring(30, url.length-13);
  const neetCodeUrl = "https://neetcode.io/solutions/" + problemSlug;
  btn.addEventListener("click", () => {
    chrome.tabs.create({
      url: neetCodeUrl
    });
  });
});
