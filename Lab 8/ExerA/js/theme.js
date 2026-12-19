
// 1. Display current year in footer
document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. Booking Form Validation
(() => {
    const form = document.getElementById("bookingForm");
    const successMessage = document.getElementById("successMessage");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            event.stopPropagation();
        } else {
            successMessage.classList.remove("d-none");
            form.reset();
            form.classList.remove("was-validated");
            return;
        }

        form.classList.add("was-validated");
    });
})();


// 3. Close mobile navbar after clicking a link
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});
