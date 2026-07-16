// Get the button
const button = document.getElementById("addTextBtn");

// Get the container
const container = document.getElementById("textContainer");

// When the button is clicked...
button.addEventListener("click", function () {

    // Create a new paragraph
    const newText = document.createElement("p");

    // Set its text
    newText.textContent = "Love u bro";

    // Add it to the page
    container.appendChild(newText);

});