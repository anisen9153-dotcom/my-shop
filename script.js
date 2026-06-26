//
// BAPI PAN STALL - Script.js
// Animations + Mobile Menu + Loader
//

//================ LOADER =================//

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1500);
});


//================ MOBILE MENU =================//

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuBtn.classList.toggle("active");
});


// Close menu when clicking a link (mobile UX)
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


//================ SMOOTH SCROLL ACTIVE EFFECT =================//

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


//================ SCROLL ANIMATION =================//

const elements = document.querySelectorAll(
    ".about-card, .pan-card, .detail-box, .why-card, .contact-card"
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "0.6s ease";
    observer.observe(el);
});


//================ EXTRA PARTICLE EFFECT (LIGHTWEIGHT) =================//

function createParticle() {
    const particle = document.createElement("div");

    particle.style.position = "fixed";
    particle.style.width = "6px";
    particle.style.height = "6px";
    particle.style.background = "rgba(255,215,0,0.6)";
    particle.style.borderRadius = "50%";
    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.top = window.innerHeight + "px";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "0";
    particle.style.boxShadow = "0 0 10px gold";

    document.body.appendChild(particle);

    let speed = Math.random() * 3 + 1;

    let move = setInterval(() => {
        let top = parseFloat(particle.style.top);
        particle.style.top = top - speed + "px";

        if (top < -20) {
            clearInterval(move);
            particle.remove();
        }
    }, 16);
}

// Create particles continuously
setInterval(createParticle, 400);