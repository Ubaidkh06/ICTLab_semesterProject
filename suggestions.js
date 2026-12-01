const suggestionForm = document.getElementById("suggestionForm");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const category = document.getElementById("category");
const suggestionText = document.getElementById("suggestionText");
const suggestionResult = document.getElementById("suggestionResult");

suggestionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = userName.value.trim();
    const emailValue = userEmail.value.trim();
    const categoryValue = category.value;
    const messageValue = suggestionText.value.trim();

    suggestionResult.textContent =
        "Thank you, " + nameValue + " (" + emailValue + ")! Your suggestion for [" +
        categoryValue + "] has been recorded: \"" + messageValue + "\"";

    suggestionForm.reset();
});