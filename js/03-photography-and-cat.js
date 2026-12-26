/* PORTO — js/03-photography-and-cat.js */
;(() => {
    const card = document.getElementById("photography-card");
    const error = document.getElementById("error-page");
    const work = document.getElementById("work");
    const footer = document.getElementById("site-footer");

    if (!card || !error || !work) return;

    // Nounou
    const originalCat = document.querySelector(".interactive-cat svg");
    const catBox = document.getElementById("error-cat");

    if (originalCat && catBox) {
        const cat = originalCat.cloneNode(true);

        cat.querySelectorAll("[id]").forEach(el => {
            el.removeAttribute("id");
        });

        catBox.appendChild(cat);

        error.addEventListener("pointermove", e => {
            const rect = catBox.getBoundingClientRect();
            const x = (e.clientX - rect.left) / innerWidth;
            const y = (e.clientY - rect.top) / innerHeight;

            cat.style.translate = `${x * 8}px ${y * 8}px`;
        });
    }

    // Space particles
    const particles = error.querySelector(".error-particles");
    const colors = ["#caff35", "#ff39b8", "#52e8ff"];

    for (let i = 0; i < 30; i++) {
        const star = document.createElement("span");

        star.className = "error-particle";

        star.style.setProperty("--x", `${Math.random() * 100 - 50}vw`);
        star.style.setProperty("--y", `${Math.random() * 60 - 30}vh`);
        star.style.setProperty("--c", colors[i % 3]);
        star.style.setProperty("--delay", `${-Math.random() * 3}s`);

        particles.appendChild(star);
    }

    // Comic error sound
    function errorSound() {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;

        const ctx = new Audio();
        ctx.resume().catch(() => {});

        [400, 220, 100].forEach((frequency, i) => {
            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();
            const start = ctx.currentTime + i * 0.12;

            oscillator.type = "triangle";
            oscillator.frequency.setValueAtTime(frequency, start);
            oscillator.frequency.exponentialRampToValueAtTime(
                frequency / 2, start + 0.16
            );

            gain.gain.setValueAtTime(0.08, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);

            oscillator.connect(gain);
            gain.connect(ctx.destination);

            oscillator.start(start);
            oscillator.stop(start + 0.2);
        });

        setTimeout(() => ctx.close(), 1000);
    }

    // Open error page
    card.addEventListener("click", e => {
        e.preventDefault();
        e.stopImmediatePropagation();

        work.hidden = true;
        error.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);
        errorSound();

        error.animate([
            { opacity: 0, transform: "scale(0.92)" },
            { opacity: 1, transform: "scale(1)" }
        ], {
            duration: 700,
            easing: "ease-out"
        });

    }, true);

    // Navigation
    document.getElementById("error-home").onclick = () => {
        error.hidden = true;
        document.querySelector('.portfolio-nav a[href="#main-portfolio"]')?.click();
    };

    document.getElementById("error-work").onclick = () => {
        error.hidden = true;
        document.querySelector('.portfolio-nav a[href="#work"]')?.click();
    };

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            error.hidden = true;
        });
    });

})();
;(() => {
    const navbar = document.querySelector(".portfolio-nav");
    const originalCat = document.querySelector(".interactive-cat svg");

    if (!navbar || !originalCat) return;

    const cat = originalCat.cloneNode(true);
    const holder = document.createElement("div");

    holder.className = "navbar-cat";

    Object.assign(holder.style, {
        position: "absolute",
        left: "50%",
        bottom: "0",
        transform: "translateX(-50%)",
        width: "100px",
        pointerEvents: "none"
    });

    if (getComputedStyle(navbar).position === "static") {
        navbar.style.position = "relative";
    }

    cat.style.width = "100%";
    cat.style.display = "block";

    const pupils = cat.querySelectorAll(".cat-pupil");

    pupils.forEach(pupil => {
        pupil.setAttribute("class", "navbar-cat-pupil");
    });

    holder.appendChild(cat);
    navbar.appendChild(holder);

    document.addEventListener("pointermove", e => {
        const matrix = cat.getScreenCTM();
        if (!matrix) return;

        const point = new DOMPoint(e.clientX, e.clientY)
            .matrixTransform(matrix.inverse());

        pupils.forEach((pupil, i) => {
            const cx = i === 0 ? 57 : 103;
            const angle = Math.atan2(point.y - 67, point.x - cx);

            pupil.setAttribute("cx", cx + Math.cos(angle) * 3.5);
            pupil.setAttribute("cy", 67 + Math.sin(angle) * 5);
        });
    });
})();
