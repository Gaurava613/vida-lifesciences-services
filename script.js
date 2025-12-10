// Simple scroll reveal + mobile nav

document.addEventListener("DOMContentLoaded", () => {
    // Scroll reveal
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.18,
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        // Fallback - show all
        revealElements.forEach((el) => el.classList.add("reveal-visible"));
    }

    // Mobile nav toggle
    const navToggle = document.querySelector(".nav-toggle");
    navToggle?.addEventListener("click", () => {
        document.body.classList.toggle("nav-open");
    });

    // Close nav when clicking a link (mobile)
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            document.body.classList.remove("nav-open");
        });
    });

    // Smooth scroll (optional – for nicer UX)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            e.preventDefault();
            window.scrollTo({
                top: targetEl.offsetTop - 72,
                behavior: "smooth",
            });
        });
    });

    // Simple (demo) form handler – prevent page reload
    const form = document.querySelector(".contact-form");
    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you! Your enquiry has been recorded. We will get back to you soon.");
        form.reset();
    });
});
