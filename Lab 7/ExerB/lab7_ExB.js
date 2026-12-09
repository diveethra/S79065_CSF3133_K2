
// =================================
// GET FORM ELEMENTS
// =================================

const membershipForm = document.getElementById("membership-form");

const progressBar = document.getElementById("progress-bar");

const progressText = document.getElementById("progress-text");

const successMessage = document.getElementById("success-message");

const submitButton = document.getElementById("submit-btn");


// =================================
// GET ALL REQUIRED FORM FIELDS
// =================================

const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];


// =================================
// UPDATE PROGRESS BAR
// =================================

function updateProgress() {

    let completedFields = 0;

    // Check how many fields are completed
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate percentage
    let percentage = (completedFields / fields.length) * 100;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage text
    progressText.textContent = percentage + "%";


    // Display message when all fields are completed
    if (percentage === 100) {

        successMessage.textContent = "Ready to submit!";

    } else {

        successMessage.textContent = "";

    }

}


// =================================
// LISTEN FOR USER INPUT
// =================================

// Update progress when user types
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    // Update progress when user selects an option
    field.addEventListener("change", updateProgress);

});


// =================================
// FORM SUBMISSION
// =================================

membershipForm.addEventListener("submit", function(event) {

    // Prevent actual form submission
    event.preventDefault();

    // Update progress before submission
    updateProgress();

    // Show confirmation message
    successMessage.textContent =
        "Thank you! Your membership form is ready.";

    // Change button text
    submitButton.innerHTML =
        '<i class="fa-solid fa-check"></i> Submitted Successfully!';

});


// =================================
// INITIAL PROGRESS
// =================================

updateProgress();
