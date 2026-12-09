
/* =====================================
   1. AUTOMATIC IMAGE SLIDESHOW
===================================== */

// Start slideshow at the first image
let slideIndex = 0;

// Function to display slideshow images
function showSlides() {

    // Get all elements with class "slide"
    const slides = document.querySelectorAll(".slide");

    // Hide all slides
    slides.forEach(function(slide) {
        slide.style.display = "none";
    });

    // Move to the next slide
    slideIndex++;

    // Return to the first slide when finished
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Change image every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* =====================================
   2. VOLUNTEER REGISTRATION PROGRESS
===================================== */

// Initial progress value
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const registrationMessage =
    document.getElementById("registration-message");

// Function to update progress bar
function updateProgress() {

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% Registered";

    // Check whether registration is full
    if (progress >= 100) {

        registrationMessage.textContent =
            "Registration full! Thank you for your support.";

        // Disable Join button
        joinButton.disabled = true;

    } else {

        registrationMessage.textContent =
            "Registration is open!";

        joinButton.disabled = false;
    }
}

// Join button event
joinButton.addEventListener("click", function() {

    // Increase progress by 10%
    if (progress < 100) {
        progress += 10;
    }

    // Update progress display
    updateProgress();

});

// Reset button event
resetButton.addEventListener("click", function() {

    // Reset progress to zero
    progress = 0;

    // Update progress display
    updateProgress();

});


/* =====================================
   3. FAQ INDEPENDENT COLLAPSIBLE PANELS
===================================== */

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".collapsible");

// Add click event to every FAQ button
faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the answer belonging to this question
        const panel = button.nextElementSibling;

        // Check whether the panel is currently open
        const isOpen = panel.style.display === "block";

        // Toggle only this FAQ answer
        if (isOpen) {

            panel.style.display = "none";
            button.setAttribute("aria-expanded", "false");

        } else {

            panel.style.display = "block";
            button.setAttribute("aria-expanded", "true");

        }

    });

});
