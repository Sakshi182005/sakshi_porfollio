const typingText = document.querySelector("#typing-text");
const words = ["AI & Data Science Enthusiast", "Python Developer", "Machine Learning Learner"];
let wordIndex = 0;
let characterIndex = 0;
let deleting = false;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function type() {
    if (!typingText) return;
    const word = words[wordIndex];
    typingText.textContent = deleting
        ? word.slice(0, characterIndex--)
        : word.slice(0, characterIndex++);

    let delay = deleting ? 45 : 90;

    if (!deleting && characterIndex > word.length) {
        deleting = true;
        delay = 1400;
    } else if (deleting && characterIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        characterIndex = 0;
        delay = 300;
    }

    window.setTimeout(type, delay);
}

if (typingText) {
    if (prefersReducedMotion) {
        typingText.textContent = words[0];
    } else {
        type();
    }
}

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navToggleIcon = navToggle.querySelector("i");

navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    navToggleIcon.classList.toggle("fa-bars", !open);
    navToggleIcon.classList.toggle("fa-xmark", open);
});

function closeNavigation() {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    navToggleIcon.classList.add("fa-bars");
    navToggleIcon.classList.remove("fa-xmark");
}

navLinks.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
});
document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) closeNavigation();
});

const sections = [...document.querySelectorAll("main section[id]")];
const sectionLinks = [...document.querySelectorAll(".nav-link")];
const siteHeader = document.querySelector(".site-header");

function updateNavigation() {
    const scrollTop = window.scrollY;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector("#scroll-bar").style.width =
        `${scrollMax > 0 ? (scrollTop / scrollMax) * 100 : 0}%`;
    document.querySelector(".back-to-top").classList.toggle("visible", scrollTop > 400);
    siteHeader.classList.toggle("scrolled", scrollTop > 12);

    let current = "home";
    sections.forEach((section) => {
        if (scrollTop >= section.offsetTop - 180) current = section.id;
    });

    sectionLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll(".reveal, .reveal-item").forEach((element) => revealObserver.observe(element));

document.querySelector("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const subject = String(values.get("subject"));
    const body = [
        `Name: ${String(values.get("name"))}`,
        `Email: ${String(values.get("email"))}`,
        "",
        String(values.get("message"))
    ].join("\n");
    const status = document.querySelector("#form-status");
    status.textContent = "Your email app will open with this message ready to send.";
    window.location.href = `mailto:sakshinasare71@gmail.com?${new URLSearchParams({ subject, body })}`;
});

const cursorOrb = document.querySelector(".cursor-orb");
const cursorSpotlight = document.querySelector(".cursor-spotlight");
if (
    cursorOrb &&
    cursorSpotlight &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !prefersReducedMotion
) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let hasPointerPosition = false;
    let animationFrame = 0;

    function updateCursorPosition() {
        currentX += (targetX - currentX) * 0.2;
        currentY += (targetY - currentY) * 0.2;
        cursorSpotlight.style.setProperty("--spotlight-x", `${currentX}px`);
        cursorSpotlight.style.setProperty("--spotlight-y", `${currentY}px`);
        cursorOrb.style.left = `${currentX}px`;
        cursorOrb.style.top = `${currentY}px`;

        if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
            animationFrame = window.requestAnimationFrame(updateCursorPosition);
        } else {
            currentX = targetX;
            currentY = targetY;
            animationFrame = 0;
        }
    }

    document.addEventListener("pointermove", (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!hasPointerPosition) {
            currentX = targetX;
            currentY = targetY;
            hasPointerPosition = true;
        }
        cursorSpotlight.classList.add("is-visible");
        cursorOrb.classList.add("is-visible");
        if (!animationFrame) animationFrame = window.requestAnimationFrame(updateCursorPosition);
    });

    document.addEventListener("pointerover", (event) => {
        if (event.target instanceof Element && event.target.closest("a, button, input, textarea")) {
            cursorOrb.classList.add("is-hovering");
        }
    });

    document.addEventListener("pointerout", (event) => {
        if (event.target instanceof Element && event.target.closest("a, button, input, textarea")) {
            cursorOrb.classList.remove("is-hovering");
        }
    });

    document.documentElement.addEventListener("pointerleave", () => {
        cursorSpotlight.classList.remove("is-visible");
        cursorOrb.classList.remove("is-visible", "is-hovering");
    });
}
