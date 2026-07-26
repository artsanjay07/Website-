/* ==========================
   Trophy Business Website
   script.js
========================== */

// Fade animation on page load
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Smooth image click animation
const images = document.querySelectorAll(".gallery img");

images.forEach((img) => {
    img.addEventListener("click", () => {

        img.style.transform = "scale(1.1)";

        setTimeout(() => {
            img.style.transform = "scale(1)";
        }, 250);

    });
});

// Button click ripple effect
const buttons = document.querySelectorAll(".btn, .more");

buttons.forEach((button) => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left = e.clientX - rect.left - size / 2 + "px";
        ripple.style.top = e.clientY - rect.top - size / 2 + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});

// Fade-up animation while scrolling
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".profile, .gallery, footer").forEach((el) => {
    el.classList.add("hidden");
    observer.observe(el);
});

// Scroll-to-top button
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});