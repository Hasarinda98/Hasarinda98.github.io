
/* =========================================
   PERSONAL DEVELOPER PORTFOLIO
   Author: W.M. Hasarinda Wasalamudali
   ========================================= */


/* 01. DARK / LIGHT THEME */

const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    themeToggle.textContent = theme === "dark" ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );
}

let savedTheme = "dark";

try {
    savedTheme = localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark";
} catch (error) {
    console.warn("Theme storage unavailable.");
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    applyTheme(newTheme);

    try {
        localStorage.setItem("portfolio-theme", newTheme);
    } catch (error) {
        console.warn("Unable to save theme preference.");
    }
});


/* 02. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(isOpen) {
    navLinks.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
}

menuToggle.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("active"));
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        setMenu(false);
    });
});

document.addEventListener("click", event => {
    if (!event.target.closest(".navbar")) {
        setMenu(false);
    }
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        navLinks.classList.contains("active")
    ) {
        setMenu(false);
        menuToggle.focus();
    }
});

window.matchMedia("(min-width: 900px)")
    .addEventListener("change", () => {
        setMenu(false);
    });


/* 03. ACTIVE NAVIGATION LINKS */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 150) {
            currentSection = section.id;
        }
    });

    const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

    if (atBottom) {
        currentSection = "contact";
    }

    navigationLinks.forEach(link => {
        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

window.addEventListener("resize", updateActiveLink);

updateActiveLink();


/* 04. PROJECT DETAILS */

const projects = {
    smartcare: {
        title: "SmartCare – Hospital Service Portal",

        description:
            "SmartCare is a high-fidelity Human-Computer " +
            "Interaction (HCI) prototype designed for " +
            "Suwasewana General Hospital. The project focuses " +
            "on appointment booking, queue management, " +
            "hospital navigation, accessibility and patient " +
            "management using human-centred design principles."
    },

    greenguard: {
        title: "GreenGuard – Smart Plant Monitoring",
        description: "A Flutter and Dart mobile application with plant management, user authentication, dashboard, alerts and Firebase Realtime Database synchronization. The interface uses Material Design 3. Screens include sensor readings, plant collections, watering schedules, reports, profile settings and dark/light login interfaces. AI disease detection is a planned enhancement."
    },

    celestial: {
        title: "Celestial Body Finder – Team Project",
        description: "An astronomy desktop application described in the team repository README. Features include searching planets, moons and stars, viewing physical properties, textured 3D models using Matplotlib and integrated VLC video playback. Built with Python and Tkinter. The supplied screenshots show celestial body search, scientific information, orbital simulation, adjustable time speed, pause and reset controls."
    },

    aerosim: {
        title: "AeroSim – Flight Simulation & Operations",
        description: "An aircraft operations workspace featuring a 3D flight simulator, aircraft registration and fleet management, flight scheduling, user roles, and interfaces for maintenance, telemetry, reports and IoT monitoring. The simulator shows keyboard and ESP32 control modes, camera settings and flight instruments. The supplied screenshots show the controller awaiting telemetry; live hardware connectivity is not verified."
    },

    portfolio: {
        title: "Personal Developer Portfolio",

        description:
            "A responsive personal portfolio developed using " +
            "HTML5, CSS3 and JavaScript. The website showcases " +
            "academic qualifications, technical skills and " +
            "projects. It includes dark and light themes, " +
            "responsive navigation and interactive project details."
    }
};


/* 05. PROJECT MODAL */

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const closeModal = document.getElementById("close-modal");

const projectButtons = document.querySelectorAll(".project-btn");

let lastProjectButton = null;

projectButtons.forEach(button => {
    button.addEventListener("click", () => {
        const project = projects[button.dataset.project];

        if (!project) return;

        lastProjectButton = button;

        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;

        document.getElementById("modal-gallery").hidden = button.dataset.project !== "smartcare";
        document.getElementById("greenguard-gallery").hidden = button.dataset.project !== "greenguard";
        document.getElementById("celestial-gallery").hidden = button.dataset.project !== "celestial";
        document.getElementById("aerosim-gallery").hidden = button.dataset.project !== "aerosim";
        modal.showModal();
        closeModal.focus();
    });
});

closeModal.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", event => {
    const rect = modal.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (event.target === modal && outside) {
        modal.close();
    }
});

modal.addEventListener("close", () => {
    lastProjectButton?.focus();
});


/* 06. SCROLL REVEAL ANIMATION */

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealElements = [...document.querySelectorAll(
    ".info-card, .skill-card, .project-card, .section-title, .education-panel, .campus-panel, .contact-links, .about-description"
)].filter(element => !element.matches(".panel-heading"));

if ("IntersectionObserver" in window && !motionPreference.matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

    revealElements.forEach(element => {
        const siblings = [...element.parentElement.children].filter(child => revealElements.includes(child));
        const order = Math.max(0, siblings.indexOf(element));
        element.style.setProperty("--reveal-delay", `${Math.min(order, 4) * 70}ms`);
        // Do not hide content that is already in view, e.g. after a deep link.
        const rect = element.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
            element.classList.add("visible");
            return;
        }
        element.classList.add("reveal");
        observer.observe(element);
    });

    // Respect changes made to the OS motion preference while the page is open.
    motionPreference.addEventListener("change", event => {
        if (!event.matches) return;
        observer.disconnect();
        revealElements.forEach(element => element.classList.remove("reveal"));
    });
}

/* Subtle pointer-responsive hero lighting (desktop pointer only). */
const heroSection = document.querySelector(".hero");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
let heroFrame = 0;
if (heroSection) {
    heroSection.addEventListener("pointermove", event => {
        if (motionPreference.matches || !finePointer.matches) return;
        const bounds = heroSection.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 100;
        const y = (event.clientY - bounds.top) / bounds.height * 100;
        cancelAnimationFrame(heroFrame);
        heroFrame = requestAnimationFrame(() => {
            heroSection.style.setProperty("--hero-x", `${x}%`);
            heroSection.style.setProperty("--hero-y", `${y}%`);
            heroSection.classList.add("hero-lit");
        });
    }, { passive: true });
    heroSection.addEventListener("pointerleave", () => {
        cancelAnimationFrame(heroFrame);
        heroSection.classList.remove("hero-lit");
    });
}

/* 07. Optional personal assets */
document.querySelectorAll('.optional-image').forEach(image => {
    const show = () => {
        if (!image.naturalWidth) return;
        image.hidden = false;
        image.nextElementSibling.hidden = true;
    };
    image.addEventListener('load', show);
    if (image.complete) show();
});

/* Reading progress */
const readingProgress = document.querySelector('.reading-progress');
function updateReadingProgress() {
 const max = document.documentElement.scrollHeight - window.innerHeight;
 readingProgress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
}
window.addEventListener('scroll', updateReadingProgress, {passive:true});
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();
