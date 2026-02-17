const input = document.getElementById("markdown-input");
const preview = document.getElementById("preview");

// For now just copy text directly
input.addEventListener("input", function () {
  preview.textContent = input.value;
});
