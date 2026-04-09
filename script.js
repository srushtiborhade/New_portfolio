// Typing Animation
var typed = new Typed("#typed", {
    strings: ["Full-Stack Developer", "Frontend Developer", "React Developer"],
    typeSpeed: 50,
    backSpeed: 25,
    loop: true
});

// Theme Toggle
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});