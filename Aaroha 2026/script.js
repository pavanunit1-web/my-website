
const enterButton = document.getElementById("enterButton");
const musicToggle = document.getElementById("musicToggle");
const music = document.getElementById("backgroundMusic");
const particleContainer = document.getElementById("particles");

let entered = false;

// Floating golden particles
for (let i = 0; i < 45; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.width = (1 + Math.random() * 3) + "px";
    particle.style.height = particle.style.width;
    particle.style.animationDuration = (7 + Math.random() * 12) + "s";
    particle.style.animationDelay = (Math.random() * 12) + "s";
    particleContainer.appendChild(particle);
}

// Start the cinematic music
async function startMusic() {
    try {
        music.volume = 0.35;
        await music.play();

        musicToggle.hidden = false;
        musicToggle.textContent = "♫ MUSIC: ON";
    } catch (error) {
        alert("Music could not play. Please check your MP3 file.");
    }
}

// Enter button
enterButton.addEventListener("click", function () {
    if (entered) return;

    entered = true;
    startMusic();

    enterButton.textContent = "WELCOME TO THE CELEBRATION";
    enterButton.disabled = true;

    document.getElementById("announcement")
        .scrollIntoView({ behavior: "smooth" });
});

// Music ON/OFF
musicToggle.addEventListener("click", function () {
    if (music.paused) {
        music.play();
        musicToggle.textContent = "♫ MUSIC: ON";
    } else {
        music.pause();
        musicToggle.textContent = "♫ MUSIC: OFF";
    }
});

// Scroll reveal animations
const sections = document.querySelectorAll(
    ".announcement, .events, .registration, .footer"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.12 });

sections.forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});
