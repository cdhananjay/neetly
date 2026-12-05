chrome.action.onClicked.addListener( async (tab) => {   
  const url = tab.url;
  if (!url?.startsWith("https://leetcode.com/problems/")) {
    return;
  }
  let slashIdxs = [];
  for (let i = 0; i < url.length; i++) {
    let c = url[i];
    if (c == '/') slashIdxs.push(i);
    if (slashIdxs.length == 5) break;
  }
  if (slashIdxs.length != 5) return;
  const slugStartIdx = slashIdxs[3] + 1;
  const slugEndIdx = slashIdxs[4] - 1;
  const problemSlug = url.substring(slugStartIdx, slugEndIdx+1);
  const neetCodeUrl = "https://neetcode.io/solutions/" + problemSlug;

  chrome.tabs.create({
      url: neetCodeUrl 
    });
});

