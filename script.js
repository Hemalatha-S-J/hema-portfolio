
// Welcome message
console.log("Welcome to Hemalatha's Portfolio!");

// Smooth reveal animation
const revealElements = document.querySelectorAll(
    ".section, .card, .about-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// Current year in footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Hemalatha | Designed with passion.`;
}
// Typing Animation
const typingText = document.querySelector(".typing-text");

const words = [
    "Aspiring Software Developer",
    "Python Developer",
    "AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {
    if (!typingText) return;

    if (charIndex < words[wordIndex].length) {
        typingText.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingText.textContent =
            words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
    }
}
typeEffect();