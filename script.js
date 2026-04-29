// Initialize EmailJS (Optional: replace with your key)
(function() { emailjs.init("YOUR_PUBLIC_KEY"); })();

// Particles
particlesJS.load('particles-js', 'https://cdn.jsdelivr.net/gh/VincentGarreau/particles.js/particles.json');

// Typing Effect
const strings = ["IT Student", "Frontend Developer", "Hackathon Enthusiast"];
let i = 0, j = 0, current = "", deleting = false;
function type() {
    current = strings[i];
    document.querySelector(".typing").textContent = deleting ? current.substring(0, j--) : current.substring(0, j++);
    if (!deleting && j > current.length) { deleting = true; setTimeout(type, 1500); }
    else if (deleting && j < 0) { deleting = false; i = (i + 1) % strings.length; j = 0; setTimeout(type, 500); }
    else { setTimeout(type, deleting ? 50 : 100); }
}
type();

// Scroll Effects
window.addEventListener("scroll", () => {
    // Progress bar
    let winScroll = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    document.getElementById("progress").style.width = (winScroll / height) * 100 + "%";

    // Reveal Logic
    document.querySelectorAll(".reveal").forEach(sec => {
        if (window.scrollY > sec.offsetTop - 500) {
            sec.classList.add("active");
            if(sec.id === "skills") {
                sec.querySelectorAll(".bar span").forEach(b => b.style.width = b.parentElement.previousElementSibling.lastElementChild.innerText);
                // Note: The line above is a shortcut. More reliable:
                sec.querySelectorAll(".bar span").forEach(b => b.style.width = b.dataset.width);
            }
        }
    });
});

// Vanilla Tilt
VanillaTilt.init(document.querySelectorAll(".tilt"), { max: 15, speed: 400 });

// Smooth Scroll
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});