const sourceText = document.querySelector("#source-text");
const translateButton = document.querySelector("#translate-button");
const clearButton = document.querySelector("#clear-button");
const charCount = document.querySelector("#char-count");
const resultPlaceholder = document.querySelector("#result-placeholder");
const translationText = document.querySelector("#translation-text");
const resultPanel = document.querySelector(".result-panel");
const toast = document.querySelector("#toast");

function showError(message) {
  toast.textContent = message;
  toast.hidden = false;
}

function clearError() {
  toast.hidden = true;
  toast.textContent = "";
}

sourceText.addEventListener("input", () => {
  charCount.textContent = `${sourceText.value.length} / 5000`;
});

clearButton.addEventListener("click", () => {
  sourceText.value = "";
  charCount.textContent = "0 / 5000";
  translationText.textContent = "";
  translationText.hidden = true;
  resultPlaceholder.hidden = false;
  clearError();
  sourceText.focus();
});

translateButton.addEventListener("click", async () => {
  const text = sourceText.value.trim();
  clearError();

  if (!text) {
    showError("Enter some Hindi text to translate.");
    sourceText.focus();
    return;
  }

  translateButton.disabled = true;
  translateButton.querySelector("span").textContent = "Translating…";
  resultPanel.setAttribute("aria-busy", "true");
  resultPlaceholder.textContent = "Finding the right words…";
  resultPlaceholder.hidden = false;
  translationText.hidden = true;

  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Translation failed. Please try again.");
    }

    translationText.textContent = data.translation;
    translationText.hidden = false;
    resultPlaceholder.hidden = true;
  } catch (error) {
    resultPlaceholder.textContent = "Your translation will appear here.";
    showError(error.message || "Unable to connect. Please try again.");
  } finally {
    translateButton.disabled = false;
    translateButton.querySelector("span").textContent = "Translate";
    resultPanel.setAttribute("aria-busy", "false");
  }
});

sourceText.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    translateButton.click();
  }
});
