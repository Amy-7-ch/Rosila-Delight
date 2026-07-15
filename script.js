/* ============================================
   CONFIGURATION — Replace with real values
   ============================================ */
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

const VIEWER_FRAMES     = 36;
const VIEWER_IMAGE_PATH = "assets/images/360/";

/* ============================================
   DOM READY — Run everything after DOM loads
   ============================================ */
document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       PRELOADER
       ========================================== */
    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        preloader.classList.add("hidden");
        setTimeout(() => {
            preloader.style.display = "none";
            triggerViewportReveals();
        }, 900);
    }

    if (document.readyState === "complete") {
        setTimeout(hidePreloader, 800);
    } else {
        window.addEventListener("load", function () {
            setTimeout(hidePreloader, 800);
        });
    }

    /* ==========================================
       CURRENT YEAR
       ========================================== */
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ==========================================
       CUSTOM CURSOR
       ========================================== */
    const cursorDot     = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    let mouseX = -100, mouseY = -100;
    let outlineX = -100, outlineY = -100;

    if (cursorDot && cursorOutline) {
        document.addEventListener("mousemove", function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top  = mouseY + "px";
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.12;
            outlineY += (mouseY - outlineY) * 0.12;
            cursorOutline.style.left = outlineX + "px";
            cursorOutline.style.top  = outlineY + "px";
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        document.querySelectorAll("a, button, input, textarea, select, .lb-trigger, .faq-q, .gallery-item").forEach(function (el) {
            el.addEventListener("mouseenter", function () { cursorOutline.classList.add("cursor-hover"); });
            el.addEventListener("mouseleave", function () { cursorOutline.classList.remove("cursor-hover"); });
        });

        document.addEventListener("mouseleave", function () {
            cursorDot.style.opacity = "0";
            cursorOutline.style.opacity = "0";
        });

        document.addEventListener("mouseenter", function () {
            cursorDot.style.opacity = "1";
            cursorOutline.style.opacity = "1";
        });
    }

    /* ==========================================
       SCROLL PROGRESS BAR
       ========================================== */
    const scrollBar = document.getElementById("scrollProgress");

    function updateScrollProgress() {
        if (!scrollBar) return;
        const scrolled = (document.documentElement.scrollTop / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollBar.style.width = Math.min(scrolled, 100) + "%";
    }

    /* ==========================================
       NAVBAR SCROLL BEHAVIOR
       ========================================== */
    const header    = document.getElementById("header");
    const navCta    = document.getElementById("nav-cta");
    const btnBackTop = document.getElementById("btnBackTop");

    function handleScroll() {
        const scrollY = window.scrollY;

        updateScrollProgress();

        if (header) {
            if (scrollY > 60) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

        if (navCta) {
            navCta.style.display = scrollY > 200 ? "inline-flex" : "none";
        }

        if (btnBackTop) {
            if (scrollY > 500) {
                btnBackTop.classList.add("show");
            } else {
                btnBackTop.classList.remove("show");
            }
        }

        checkReveals();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    /* ==========================================
       MOBILE MENU
       ========================================== */
    const hamburger = document.getElementById("hamburger");
    const navLinks  = document.getElementById("navLinks");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            hamburger.classList.toggle("open", isOpen);
            hamburger.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                hamburger.classList.remove("open");
            });
        });
    }

    /* ==========================================
       THEME TOGGLE
       ========================================== */
    const themeToggle = document.getElementById("themeToggle");
    let isDark = localStorage.getItem("theme") === "dark";

    function applyTheme() {
        document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    }

    applyTheme();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            isDark = !isDark;
            localStorage.setItem("theme", isDark ? "dark" : "light");
            applyTheme();
        });
    }

    /* ==========================================
       REVEAL ON SCROLL
       ========================================== */
    const revealEls = document.querySelectorAll(".reveal");

    function checkReveals() {
        const windowHeight = window.innerHeight;
        revealEls.forEach(function (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top < windowHeight - 60) {
                el.classList.add("visible");
            }
        });
    }

    function triggerViewportReveals() {
        checkReveals();
    }

    checkReveals();

    /* ==========================================
       STATS COUNTER
       ========================================== */
    const statNums    = document.querySelectorAll(".stat-num");
    let statsTriggered = false;

    function animateStats() {
        if (statsTriggered) return;
        const statsSection = document.querySelector(".stats-section");
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            statsTriggered = true;
            statNums.forEach(function (el) {
                const target   = parseInt(el.getAttribute("data-target"), 10);
                const suffix   = target > 100 ? "+" : "";
                const duration = 1800;
                const steps    = 60;
                const step     = target / steps;
                let current    = 0;
                let count      = 0;

                const timer = setInterval(function () {
                    count++;
                    current = Math.min(Math.ceil(step * count), target);
                    el.textContent = current + suffix;
                    if (current >= target) clearInterval(timer);
                }, duration / steps);
            });
        }
    }

    window.addEventListener("scroll", animateStats, { passive: true });
    animateStats();

    /* ==========================================
       GALLERY LIGHTBOX
       ========================================== */
    const lightbox = document.getElementById("lightbox");
    const lbImg    = document.getElementById("lb-img");
    const lbClose  = document.querySelector(".lb-close");

    document.querySelectorAll(".lb-trigger").forEach(function (img) {
        img.addEventListener("click", function () {
            if (!lightbox || !lbImg) return;
            lbImg.src = img.src;
            lbImg.alt = img.alt;
            lightbox.classList.add("open");
            document.body.style.overflow = "hidden";
        });
    });

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        document.body.style.overflow = "";
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) {
        lightbox.addEventListener("click", function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeLightbox();
    });

    /* ==========================================
       REVIEWS SLIDER
       ========================================== */
    const reviewTrack = document.getElementById("reviewTrack");
    const dotsWrap    = document.getElementById("sliderDots");

    if (reviewTrack && dotsWrap) {
        const slides    = reviewTrack.querySelectorAll(".review-card");
        let activeSlide = 0;
        let sliderTimer;

        slides.forEach(function (_, i) {
            const dot = document.createElement("button");
            dot.classList.add("dot");
            dot.setAttribute("aria-label", "Slide " + (i + 1));
            if (i === 0) dot.classList.add("active");
            dot.addEventListener("click", function () {
                goToSlide(i);
                resetTimer();
            });
            dotsWrap.appendChild(dot);
        });

        function goToSlide(index) {
            activeSlide = (index + slides.length) % slides.length;
            reviewTrack.style.transform = "translateX(-" + activeSlide * 100 + "%)";
            dotsWrap.querySelectorAll(".dot").forEach(function (d, i) {
                d.classList.toggle("active", i === activeSlide);
            });
        }

        function resetTimer() {
            clearInterval(sliderTimer);
            sliderTimer = setInterval(function () {
                goToSlide(activeSlide + 1);
            }, 5000);
        }

        resetTimer();
    }

    /* ==========================================
       FAQ ACCORDION
       ========================================== */
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {
        const question = item.querySelector(".faq-q");
        if (!question) return;

        question.addEventListener("click", function () {
            const isActive = item.classList.contains("active");
            faqItems.forEach(function (fi) { fi.classList.remove("active"); });
            if (!isActive) item.classList.add("active");
        });
    });

    /* ==========================================
       CONTACT FORM — EmailJS
       ========================================== */
    if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    const form      = document.getElementById("inquiryForm");
    const msgDiv    = document.getElementById("form-message");
    const submitBtn = document.getElementById("submitBtn");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            if (!submitBtn || !msgDiv) return;

            submitBtn.textContent = "Sending...";
            submitBtn.disabled    = true;
            msgDiv.style.display  = "none";
            msgDiv.innerHTML      = "";

            const params = {
                from_name    : document.getElementById("name")?.value    || "",
                company      : document.getElementById("company")?.value  || "",
                email        : document.getElementById("email")?.value    || "",
                phone        : document.getElementById("phone")?.value    || "",
                inquiry_type : document.getElementById("inquiry_type")?.value || "",
                country      : document.getElementById("country")?.value  || "",
                message      : document.getElementById("message")?.value  || ""
            };

            function showSuccess() {
                msgDiv.innerHTML     = '<span class="success-msg">✓ Thank you! Your inquiry has been sent. We will contact you shortly.</span>';
                msgDiv.style.display = "block";
                form.reset();
                submitBtn.textContent = "Send Inquiry";
                submitBtn.disabled    = false;
            }

            function showError(err) {
                console.error("Form error:", err);
                msgDiv.innerHTML     = '<span class="error-msg">✗ Failed to send. Please email us directly at export@ojasexports.com</span>';
                msgDiv.style.display = "block";
                submitBtn.textContent = "Send Inquiry";
                submitBtn.disabled    = false;
            }

            /* Demo mode — no real EmailJS keys set */
            if (EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID") {
                setTimeout(showSuccess, 1200);
                return;
            }

            /* Real send */
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
                .then(showSuccess)
                .catch(showError);
        });
    }

    /* ==========================================
       ACTIVE NAV LINK ON SCROLL
       ========================================== */
    const sections  = document.querySelectorAll("section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a");

    function updateActiveNav() {
        let current = "";
        sections.forEach(function (sec) {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) current = sec.getAttribute("id");
        });
        navAnchors.forEach(function (a) {
            a.classList.remove("active");
            if (a.getAttribute("href") === "#" + current) a.classList.add("active");
        });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

}); /* END DOMContentLoaded */