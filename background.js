chrome.action.onClicked.addListener( async (tab) => {   
  const url = tab.url;
  if (!url?.startsWith("https://leetcode.com/problems/")) {
    return;
  }
  const problemSlug = url.substring(30, url.length-13);
  const neetCodeUrl = "https://neetcode.io/solutions/" + problemSlug;

  chrome.tabs.create({
      url: neetCodeUrl 
    });
});

