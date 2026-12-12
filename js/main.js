
// Select the navbar
const navbar = document.querySelector(".navbar");

// Listen for the scroll event
window.addEventListener("scroll", () => {
    // If user scrolls down more than 50 pixels...
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled"); // ...shrink the navbar
    } else {
        navbar.classList.remove("scrolled"); // ...otherwise, make it big again
    }
});