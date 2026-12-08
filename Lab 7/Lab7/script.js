
// =====================================
// 1. SIDE NAVIGATION
// =====================================

const sideNav = document.getElementById("sideNav");
const menuToggle = document.getElementById("menuToggle");
const closeSide = document.getElementById("closeSide");

menuToggle.addEventListener("click", () => {
    sideNav.classList.add("open");
});

closeSide.addEventListener("click", () => {
    sideNav.classList.remove("open");
});

// Close side navigation after selecting a link
document.querySelectorAll(".side-nav a").forEach(link => {
    link.addEventListener("click", () => {
        sideNav.classList.remove("open");
    });
});


// =====================================
// 2. AUTOMATIC IMAGE SLIDESHOW
// =====================================

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("slideDots");

let currentSlide = 0;
let slideshowTimer;

const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

// Create slideshow dots
slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.classList.add("slide-dot");
    dot.setAttribute("aria-label", `Show slide ${index + 1}`);

    dot.addEventListener("click", () => {
        showSlide(index);
        restartSlideshow();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".slide-dot");

// Display selected slide
function showSlide(index) {

    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

// Next slide
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Previous slide
function previousSlide() {
    showSlide(currentSlide - 1);
}

// Automatic slideshow every 4 seconds
function startSlideshow() {
    slideshowTimer = setInterval(nextSlide, 4000);
}

// Restart timer after manual interaction
function restartSlideshow() {
    clearInterval(slideshowTimer);
    startSlideshow();
}

nextButton.addEventListener("click", () => {
    nextSlide();
    restartSlideshow();
});

prevButton.addEventListener("click", () => {
    previousSlide();
    restartSlideshow();
});

// Start slideshow
showSlide(0);
startSlideshow();


// =====================================
// 3. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

// Observe all reveal elements
revealElements.forEach(element => {
    revealObserver.observe(element);
});


// =====================================
// 4. ANIMATED PROGRESS BARS
// =====================================

const progressSection = document.querySelector(".progress-section");
const progressBars = document.querySelectorAll(".progress-fill");

let progressStarted = false;

const progressObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !progressStarted) {

            progressStarted = true;

            progressBars.forEach(bar => {

                const progressValue = bar.getAttribute("data-progress");

                bar.style.width = progressValue + "%";

            });

            progressObserver.unobserve(progressSection);
        }

    });

}, {
    threshold: 0.3
});

progressObserver.observe(progressSection);


// =====================================
// 5. COLLAPSIBLE FAQ SECTION
// =====================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("open");

        // Close all other FAQ items
        faqItems.forEach(otherItem => {

            otherItem.classList.remove("open");

            otherItem.querySelector(".faq-answer").style.maxHeight = null;

            otherItem.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

        });

        // Open selected FAQ item
        if (!isOpen) {

            item.classList.add("open");

            answer.style.maxHeight = answer.scrollHeight + "px";

            question.setAttribute("aria-expanded", "true");

        }

    });

    question.setAttribute("aria-expanded", "false");

});


// =====================================
// 6. BOOKING FORM VALIDATION
// =====================================

const bookingForm = document.getElementById("bookingForm");
const travelDate = document.getElementById("travelDate");

// Prevent selecting a past date
const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

travelDate.min = localToday;

// Handle booking form submission
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const destination = document.getElementById("destination").value;
    const date = travelDate.value;
    const travellers = document.getElementById("travellers").value;

    if (!destination || !date || !travellers) {
        alert("Please complete all booking fields.");
        return;
    }

    alert(
        "Your trip enquiry has been submitted!\n\n" +
        "Destination: " + destination + "\n" +
        "Travel Date: " + date + "\n" +
        "Travellers: " + travellers
    );

    bookingForm.reset();
});


// =====================================
// 7. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
