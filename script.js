const RecordModeBtn = document.getElementById("RecordMode");
RecordModeBtn.addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: hideUI,
    });
  });
});

const hideUI = () => {
  const elementsToHide = document.querySelector('[jsname="Qiayqc"]');

  let isHidden = window.isHidden || false;

  if (typeof isHidden === "undefined") {
    console.error("isHidden is not defined in the current scope.");
    return;
  }

  if (!isHidden) {
    elementsToHide.style.display = "none";

    window.isHidden = true;
    console.log("Record Mode Activated");
  } else {
    elementsToHide.style.display = "";

    window.isHidden = false;
    console.log("Record Mode Deactivated");
  }
};
