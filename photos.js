"use strict";

/* global variables */
var photoOrder = [1, 2, 3, 4, 5];
var autoplayInterval; // Variable to store interval ID for autoplay

/* Populate the image elements */
function populateFigures() {
    for (var i = 1; i < 4; i++) {
        var filename = "photos/photo0" + photoOrder[i] + ".jpg"; // Updated path
        document.getElementsByTagName("img")[i - 1].src = filename;
    }
}

/* Shift images one step to the right */
function rightArrow() {
    for (var i = 0; i < 5; i++) {
        photoOrder[i] = (photoOrder[i] % 5) + 1;
    }
    populateFigures();
}

/* Shift images one step to the left */
function leftArrow() {
    for (var i = 0; i < 5; i++) {
        photoOrder[i] = (photoOrder[i] === 1) ? 5 : photoOrder[i] - 1;
    }
    populateFigures();
}

/* Open zoom window when an image is clicked */
function zoomFig(event) {
    var imgSrc = event.target.src.replace("sm", "");
    var zoomWindow = window.open("zoom.html?src=" + imgSrc, "_blank", "width=960,height=600");
}

/* Function to add images to favorites */
function addToFavorites(imgSrc) {
    var favorites = document.getElementById("favorites");
    var favMessage = document.getElementById("favMessage");

    if (favorites.children.length >= 3) {
        favMessage.textContent = "You can only have 3 favorites. Please remove one first.";
        return;
    } else {
        favMessage.textContent = ""; // Clear message if under limit
    }

    var div = document.createElement("div");
    div.classList.add("favorite-item");

    var img = document.createElement("img");
    img.src = imgSrc;
    img.width = 100;

    var removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = function() {
        favorites.removeChild(div);
        favMessage.textContent = ""; // Clear warning message when an item is removed
    };

    div.appendChild(img);
    div.appendChild(removeBtn);
    favorites.appendChild(div);
}

/* Start Autoplay */
function startAutoplay() {
    autoplayInterval = setInterval(rightArrow, 2000); // Change image every 2 seconds
    document.getElementById("startAutoplay").disabled = true; // Disable start button while autoplay is active
    document.getElementById("stopAutoplay").disabled = false; // Enable stop button
}

/* Stop Autoplay */
function stopAutoplay() {
    clearInterval(autoplayInterval); // Stop the autoplay interval
    document.getElementById("startAutoplay").disabled = false; // Enable start button
    document.getElementById("stopAutoplay").disabled = true; // Disable stop button
}

/* Set up event listeners */
function createEventListeners() {
    document.getElementById("leftarrow").addEventListener("click", leftArrow);
    document.getElementById("rightarrow").addEventListener("click", rightArrow);
    document.querySelectorAll("img").forEach(img => img.addEventListener("click", zoomFig));
    document.getElementById("startAutoplay").addEventListener("click", startAutoplay);
    document.getElementById("stopAutoplay").addEventListener("click", stopAutoplay);
}

/* Initialize page */
window.addEventListener("load", () => {
    createEventListeners();
    populateFigures();
});
