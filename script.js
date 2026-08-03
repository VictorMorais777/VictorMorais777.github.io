
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

function applyTheme(theme) {
    if (theme === "light") {
        body.classList.add("light-mode");
        themeToggle.textContent = "☀️";
    } else {
        body.classList.remove("light-mode");
        themeToggle.textContent = "🌙";
    }
}


const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const isLight = body.classList.contains("light-mode");
    const newTheme = isLight ? "dark" : "light";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});


const revealSelectors = [
    ".timeline-item",
    ".skill-card",
    ".projeto-card",
    ".certificacoes-card",
    "#about .about-content",
    ".carreira h4",
    ".projetos h2",
    ".certificacoes h2",
    ".contato h2"
];

const revealElements = document.querySelectorAll(revealSelectors.join(", "));


revealElements.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 6) * 0.08}s`;
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // anima uma vez só, fica mais fluido
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px"
    }
);

revealElements.forEach((el) => observer.observe(el));