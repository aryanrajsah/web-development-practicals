// Mobile navigation menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
const links = navLinks.querySelectorAll("a");
links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Light / Dark theme toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    themeBtn.textContent = document.body.classList.contains("dark-theme") ? "☀️" : "🌙";
});

// Interactive contact form submission
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const senderName = document.getElementById("senderName").value.trim();

    if (senderName !== "") {
        formStatus.textContent = "Thank you, " + senderName + "! Your message has been received.";
        contactForm.reset();
    }
});
