
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. THEME TOGGLE
    ===================================== */

    const body = document.body;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.querySelector(".theme-icon");
    const themeLabel = document.querySelector(".theme-label");

    function applyTheme(theme) {

        body.dataset.theme = theme;

        const isLight = theme === "light";

        if (themeIcon) {
            themeIcon.textContent = isLight ? "☾" : "☼";
        }

        if (themeLabel) {
            themeLabel.textContent = isLight
                ? "DARK MODE"
                : "LIGHT MODE";
        }

        if (themeToggle) {

            themeToggle.setAttribute(
                "aria-pressed",
                String(isLight)
            );

            themeToggle.setAttribute(
                "aria-label",
                isLight
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );

            themeToggle.setAttribute(
                "title",
                isLight
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );
        }

        try {
            localStorage.setItem("wani-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("wani-theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    applyTheme(savedTheme);

    themeToggle?.addEventListener("click", () => {

        const newTheme =
            body.dataset.theme === "dark"
                ? "light"
                : "dark";

        applyTheme(newTheme);

    });


    /* =====================================
       2. LIVE MALAYSIA CLOCK
    ===================================== */

    const clock = document.getElementById("liveClock");
    const day = document.getElementById("liveDay");
    const date = document.getElementById("liveDate");

    function updateMalaysiaClock() {

        const now = new Date();

        if (clock) {

            clock.textContent =
                new Intl.DateTimeFormat("en-GB", {

                    timeZone: "Asia/Kuala_Lumpur",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false

                }).format(now);

        }

        if (day) {

            day.textContent =
                new Intl.DateTimeFormat("en-GB", {

                    timeZone: "Asia/Kuala_Lumpur",
                    weekday: "long"

                }).format(now).toUpperCase();

        }

        if (date) {

            date.textContent =
                new Intl.DateTimeFormat("en-GB", {

                    timeZone: "Asia/Kuala_Lumpur",
                    day: "2-digit",
                    month: "long",
                    year: "numeric"

                }).format(now).toUpperCase();

        }

    }

    updateMalaysiaClock();

    window.setInterval(updateMalaysiaClock, 1000);


    /* =====================================
       3. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".reveal-section, .experience-card, .learning-card, .intro-card, .achievement-layout"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }


    /* =====================================
       4. CUSTOM CURSOR
    ===================================== */

    const customCursor = document.querySelector(".custom-cursor");

    const isDesktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (customCursor && isDesktop) {

        document.addEventListener("mousemove", event => {

            customCursor.style.left = event.clientX + "px";
            customCursor.style.top = event.clientY + "px";

        });

        document.addEventListener("mousedown", () => {
            customCursor.classList.add("cursor-click");
        });

        document.addEventListener("mouseup", () => {
            customCursor.classList.remove("cursor-click");
        });

    } else if (customCursor) {

        customCursor.style.display = "none";

    }


    /* =====================================
       5. BACK TO TOP
    ===================================== */

    const backTop = document.querySelector(".back-top");

    if (backTop) {

        backTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});

// BADMINTON VIDEO POP-UP
document.addEventListener("DOMContentLoaded", function () {
    const openVideoButton = document.getElementById("openBadmintonVideo");
    const videoDialog = document.getElementById("badmintonVideoDialog");
    const closeVideoButton = document.getElementById("closeBadmintonVideo");
    const badmintonVideo = document.getElementById("badmintonVideo");

    if (!openVideoButton || !videoDialog || !closeVideoButton || !badmintonVideo) {
        return;
    }

    openVideoButton.addEventListener("click", function () {
        videoDialog.showModal();
        badmintonVideo.currentTime = 0;
        badmintonVideo.play();
    });

    closeVideoButton.addEventListener("click", function () {
        badmintonVideo.pause();
        badmintonVideo.currentTime = 0;
        videoDialog.close();
    });

    videoDialog.addEventListener("click", function (event) {
        if (event.target === videoDialog) {
            badmintonVideo.pause();
            badmintonVideo.currentTime = 0;
            videoDialog.close();
        }
    });

    videoDialog.addEventListener("close", function () {
        badmintonVideo.pause();
        badmintonVideo.currentTime = 0;
    });
});

/* =========================================
   FLOATING ACCESSIBILITY FONT CONTROLS
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Prevent duplicate toolbar
    if (document.querySelector(".font-accessibility-toolbar")) {
        return;
    }

    // Create floating toolbar
    const toolbar = document.createElement("div");

    toolbar.className = "font-accessibility-toolbar";
    toolbar.setAttribute("role", "group");
    toolbar.setAttribute("aria-label", "Font size controls");

    toolbar.innerHTML = `
        <button type="button" class="font-minus"
            aria-label="Decrease font size">A−</button>

        <button type="button" class="font-default"
            aria-label="Default font size">A</button>

        <button type="button" class="font-plus"
            aria-label="Increase font size">A+</button>
    `;

    // Add toolbar without changing navigation
    document.body.appendChild(toolbar);

    // Font size settings
    const STORAGE_KEY = "wanyFontScale";
    const MIN_SCALE = 0.8;
    const MAX_SCALE = 1.4;
    const STEP = 0.1;

    let fontScale = 1;

    // Load saved font size
    try {
        const savedScale = localStorage.getItem(STORAGE_KEY);

        if (savedScale !== null) {
            const parsedScale = Number(savedScale);

            if (
                Number.isFinite(parsedScale) &&
                parsedScale >= MIN_SCALE &&
                parsedScale <= MAX_SCALE
            ) {
                fontScale = parsedScale;
            }
        }
    } catch (error) {
        console.warn("Font preference could not be loaded.");
    }

    // Identify original font sizes
    const textElements = document.querySelectorAll(`
        body h1, body h2, body h3, body h4,
        body h5, body h6,
        body p, body a, body li,
        body label, body button,
        body input, body textarea,
        body select, body option,
        body span, body small,
        body strong, body em,
        body blockquote, body td, body th
    `);

    const originalSizes = new Map();

    textElements.forEach(function (element) {

        if (toolbar.contains(element)) return;

        const originalSize = parseFloat(
            window.getComputedStyle(element).fontSize
        );

        if (Number.isFinite(originalSize)) {
            originalSizes.set(element, originalSize);
        }
    });

    // Apply font size
    function applyFontSize() {

        originalSizes.forEach(function (originalSize, element) {

            element.style.fontSize =
                (originalSize * fontScale) + "px";

        });

        try {
            localStorage.setItem(STORAGE_KEY, fontScale);
        } catch (error) {
            console.warn("Font preference could not be saved.");
        }
    }

    // Decrease font size
    toolbar.querySelector(".font-minus").addEventListener(
        "click", function () {

            fontScale = Math.max(
                MIN_SCALE,
                Math.round((fontScale - STEP) * 10) / 10
            );

            applyFontSize();
        }
    );

    // Return to default font size
    toolbar.querySelector(".font-default").addEventListener(
        "click", function () {

            fontScale = 1;
            applyFontSize();

            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (error) {
                console.warn("Font preference could not be reset.");
            }
        }
    );

    // Increase font size
    toolbar.querySelector(".font-plus").addEventListener(
        "click", function () {

            fontScale = Math.min(
                MAX_SCALE,
                Math.round((fontScale + STEP) * 10) / 10
            );

            applyFontSize();
        }
    );

    // Apply saved font size when page loads
    applyFontSize();

});

/* =========================================
   SKILL PHOTO POPUP — SAME AS MEMORY GALLERY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const lightbox = document.getElementById("memoryLightbox");
    const popupImage = document.getElementById("memoryPopupImage");
    const popupCaption = document.getElementById("memoryPopupCaption");
    const closeButton = document.getElementById("memoryClose");

    if (!lightbox || !popupImage || !closeButton) return;

    // Open photo
    document.querySelectorAll(".skills-page .journal-photo").forEach(function (photo) {

        photo.addEventListener("click", function () {

            const image = photo.querySelector("img");
            if (!image) return;

            popupImage.src = photo.dataset.image || image.src;
            popupImage.alt = image.alt;

            if (popupCaption) {
                popupCaption.textContent =
                    photo.dataset.caption || image.alt;
            }

            lightbox.classList.add("is-open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.classList.add("memory-popup-open");

        });

    });

    // Close popup
    function closePopup() {

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("memory-popup-open");

        popupImage.src = "";

    }

    closeButton.addEventListener("click", closePopup);

    // Click outside photo to close
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closePopup();
        }

    });

    // Press Escape to close
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
            closePopup();
        }

    });

});

