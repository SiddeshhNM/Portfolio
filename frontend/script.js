/**
 * Siddesh N M Portfolio - Vanilla JS
 * - Renders projects
 * - Mobile navbar toggle
 * - Smooth UX helpers (close menu on click)
 * - Basic contact form validation
 * - Sends contact form to Flask backend with fetch()
 */

// -------------------------
// Config
// -------------------------

// Flask now serves both frontend and backend from the same origin
// Use relative URL since we're on the same server
const BACKEND_BASE_URL = "";

// -------------------------
// Navbar (mobile)
// -------------------------

const navToggleBtn = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  navToggleBtn.setAttribute("aria-expanded", String(isOpen));
  navToggleBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

if (navToggleBtn && navLinks) {
  navToggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  // Close menu after clicking a link (better UX on mobile).
  navLinks.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.tagName === "A") setMenuOpen(false);
  });
}

// -------------------------
// Resume download (ensure it works)
// -------------------------

const resumeDownloadBtn = document.getElementById("resumeDownload");
if (resumeDownloadBtn) {
  resumeDownloadBtn.addEventListener("click", function(e) {
    // Ensure download works even if browser doesn't support download attribute
    const link = this;
    const url = link.getAttribute("href");
    
    // Try to trigger download programmatically as fallback
    fetch(url)
      .then(response => {
        if (!response.ok) {
          console.warn("Resume file not found or not accessible");
          // Let browser handle it naturally (will navigate to PDF)
        }
      })
      .catch(err => {
        console.warn("Could not verify resume file:", err);
        // Still let browser handle it
      });
  });
}

// -------------------------
// Footer year
// -------------------------

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// -------------------------
// Projects (placeholder data)
// -------------------------

const projects = [
   {
   name: "Shoe Landing Page",
description:
  "A modern and responsive shoe product landing page built using React.js with Tailwind CSS and smooth UI interactions.",
technologies: ["React.js", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
githubUrl: "https://github.com/SiddeshhNM/Shoe-frontend-design",
liveUrl: "https://treadshoe-frontend-design.vercel.app/",

  },

  {
    name: "Travel Blog Website",
    description:
      "A clean blog layout with responsive design, reusable components, and easy content updates.",
    technologies: ["TypeScript", "HTML", "CSS"],
    githubUrl: "https://github.com/SiddeshhNM/Travel-Blog-website",
    liveUrl: "https://travelblogwebsite-two.vercel.app/",
  },
 
    {
    name: "QR Code Generator",
    description:
      "A simple web app that generates QR codes from text/links, with download support.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/SiddeshhNM/Qr-code-generator",
    liveUrl: "#",
  },
];

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  projects.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card project-card";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = p.name;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = p.description;

    const techWrap = document.createElement("div");
    techWrap.className = "project-tech";
    p.technologies.forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      techWrap.appendChild(tag);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";

    const githubBtn = document.createElement("a");
    githubBtn.className = "btn btn-secondary";
    githubBtn.href = p.githubUrl;
    githubBtn.target = "_blank";
    githubBtn.rel = "noreferrer";
    githubBtn.textContent = "GitHub";

    const liveBtn = document.createElement("a");
    liveBtn.className = "btn btn-primary";
    liveBtn.href = p.liveUrl;
    liveBtn.target = p.liveUrl === "#" ? "" : "_blank";
    liveBtn.rel = p.liveUrl === "#" ? "" : "noreferrer";
    liveBtn.textContent = "Live Demo";

    actions.appendChild(githubBtn);
    actions.appendChild(liveBtn);

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(techWrap);
    card.appendChild(actions);

    grid.appendChild(card);
  });
}

renderProjects();

// -------------------------
// Contact form (validation + fetch)
// -------------------------

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const sendBtn = document.getElementById("sendBtn");

function setFieldError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message || "";
}

function isValidEmail(email) {
  // Simple beginner-friendly check (not perfect, but good enough for basic validation).
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setStatus(message, type = "info") {
  if (!formStatus) return;
  formStatus.textContent = message;
  if (type === "success") formStatus.style.color = "#86efac";
  else if (type === "error") formStatus.style.color = "#fca5a5";
  else formStatus.style.color = "";
}

async function sendContactMessage(payload) {
  const response = await fetch(`${BACKEND_BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMessage = data && data.error ? data.error : "Failed to send message.";
    throw new Error(errorMessage);
  }
  return data;
}

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Read fields
    const name = document.getElementById("name")?.value?.trim() || "";
    const email = document.getElementById("email")?.value?.trim() || "";
    const message = document.getElementById("message")?.value?.trim() || "";

    // Clear old errors
    setFieldError("name", "");
    setFieldError("email", "");
    setFieldError("message", "");
    setStatus("");

    // Basic validation
    let hasError = false;
    if (name.length < 2) {
      setFieldError("name", "Please enter your name (at least 2 characters).");
      hasError = true;
    }
    if (!isValidEmail(email)) {
      setFieldError("email", "Please enter a valid email address.");
      hasError = true;
    }
    if (message.length < 10) {
      setFieldError("message", "Please enter a message (at least 10 characters).");
      hasError = true;
    }
    if (hasError) return;

    // Submit
    try {
      if (sendBtn) sendBtn.disabled = true;
      setStatus("Sending...", "info");

      await sendContactMessage({ name, email, message });

      contactForm.reset();
      setStatus("Message sent successfully! I'll get back to you soon.", "success");
    } catch (err) {
      setStatus(err.message || "Something went wrong. Please try again.", "error");
    } finally {
      if (sendBtn) sendBtn.disabled = false;
    }
  });
}

