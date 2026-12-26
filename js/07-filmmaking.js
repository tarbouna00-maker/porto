/* PORTO — js/07-filmmaking.js */
;(() => {

    const section = document.getElementById("filming-projects");
    const work = document.getElementById("work");

    if (!section || !work) return;

    const films = [

        {
            title: "One Last Chance",
            type: "SHORT FILM",
            duration: "05:22",
            description: "Romantic short film · Written & directed by Maram Ayman",
            src: "assets/WhatsApp Video 2025-05-21 at 21.41.21_e1d51f4e.mp4"
        },

        {
            title: "Grand Egyptian Museum",
            type: "DOCUMENTARY",
            duration: "01:35",
            description: "Documentary · Egyptian heritage",
            src: "assets/IMG_5219.mp4"
        },

        {
            title: "Jumanji",
            type: "TRAILER EDIT",
            duration: "01:11",
            description: "Trailer editing · Adventure film",
            src: "assets/Trailer 1 Tma.mp4"
        },

        {
            title: "Travel Diaries",
            type: "TRAVEL REEL",
            duration: "01:20",
            description: "Vertical travel edit · Landscapes and experiences",
            src: "assets/Travel Vlog Tma.mp4"
        },

        {
            title: "A Day Out",
            type: "LIFESTYLE VIDEO",
            duration: "00:48",
            description: "Lifestyle edit · Everyday moments",
            src: "assets/Img 1876.mp4"
        },

        {
            title: "Villa Café",
            type: "CAFÉ PROMO",
            duration: "02:02",
            description: "Café video · Coffee preparation and atmosphere",
            src: "assets/Sequence 01_1.mp4"
        },

        {
            title: "Scenic Escape",
            type: "SCENIC MONTAGE",
            duration: "00:21",
            description: "Scenic montage · Travel and landscapes",
            src: "assets/WhatsApp Video 2026-04-20 at 12.28.40 PM.mp4"
        },

        {
            title: "Talk Show Teaser",
            type: "TEASER EDIT",
            duration: "00:37",
            description: "Teaser edit · Entertainment",
            src: "assets/activity1.mp4"
        },

        {
            title: "Café Moments",
            type: "SHORT VIDEO",
            duration: "00:54",
            description: "Short video · Café scenes and emotion",
            src: "assets/IMG_4208_10.mp4"
        }

    ];

    const reel = document.getElementById("film-reel");
    const track = document.getElementById("film-track");
    const player = document.getElementById("film-player");
    const fullVideo = document.getElementById("film-full-video");

    const prev = document.getElementById("film-prev");
    const next = document.getElementById("film-next");

    let current = 0;

    // Create video cards

    track.innerHTML = films.map((film, i) => `
        <button class="film-card" data-index="${i}">

            <span class="film-preview">
                <img class="film-cover"
                    src="assets/Video_Covers/${encodeURIComponent(film.src.split("/").pop().replace(/\.mp4$/i, ".jpg"))}"
                    alt="" loading="lazy" decoding="async">

                <span class="film-play">▶</span>
            </span>

            <span class="film-card-caption">
                <strong>${film.title}</strong>
                <span>${film.duration}</span>
            </span>

            <span class="film-type">${film.type}</span>

        </button>
    `).join("");

    const cards = [...track.querySelectorAll(".film-card")];

    // Center selected film

    function moveTrack(drag = 0) {

        const card = cards[current];

        const position =
            reel.clientWidth / 2 -
            card.offsetLeft -
            card.offsetWidth / 2 + drag;

        track.style.transform =
            `translate3d(${position}px, 0, 0)`;
    }

    function selectFilm(index) {

        current = Math.max(0, Math.min(index, films.length - 1));

        const film = films[current];

        cards.forEach((card, i) => {
            card.classList.toggle("active", i === current);
            card.setAttribute("aria-pressed", i === current);
        });

        document.getElementById("film-title")
            .textContent = film.title;

        document.getElementById("film-description")
            .textContent = film.description;

        document.getElementById("film-counter")
            .textContent =
            `${String(current + 1).padStart(2, "0")} / 09`;

        document.getElementById("film-progress-bar")
            .style.width = `${(current + 1) / films.length * 100}%`;

        prev.disabled = current === 0;
        next.disabled = current === films.length - 1;

        moveTrack();
    }

    // Mouse wheel scroll

    let lastScroll = 0;

    reel.addEventListener("wheel", (e) => {

        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY)
            ? e.deltaX : e.deltaY;

        if (Math.abs(delta) < 2) return;

        const direction = delta > 0 ? 1 : -1;

        if (
            (current === 0 && direction === -1) ||
            (current === films.length - 1 && direction === 1)
        ) return;

        e.preventDefault();

        if (Date.now() - lastScroll < 300) return;

        lastScroll = Date.now();

        selectFilm(current + direction);

    }, { passive: false });

    // Mouse and touch dragging

    let startX = 0;
    let dragging = false;
    let pointerID = null;
    let lastDrag = 0;

    reel.addEventListener("pointerdown", (e) => {

        if (e.button !== 0 || !e.isPrimary) return;

        pointerID = e.pointerId;
        startX = e.clientX;
        dragging = false;
    });

    reel.addEventListener("pointermove", (e) => {

        if (e.pointerId !== pointerID) return;

        const distance = e.clientX - startX;

        if (Math.abs(distance) > 8 && !dragging) {
            dragging = true;
            reel.setPointerCapture(e.pointerId);
            reel.classList.add("is-dragging");
        }

        if (dragging) moveTrack(distance);
    });

    function endDrag(e) {

        if (e.pointerId !== pointerID) return;

        const distance = e.clientX - startX;

        reel.classList.remove("is-dragging");

        if (dragging) {

            lastDrag = Date.now();

            const step = cards[current].offsetWidth + 20;

            if (Math.abs(distance) > 45) {
                const amount = Math.max(
                    1, Math.round(Math.abs(distance) / step)
                );

                selectFilm(current + (distance < 0 ? amount : -amount));
            } else {
                moveTrack();
            }
        }

        dragging = false;
        pointerID = null;
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Play selected film

    function playFilm() {

        if (player.open) return;

        fullVideo.src = films[current].src;
        player.showModal();
        fullVideo.play().catch(() => {});

    }

    track.addEventListener("click", (e) => {

        if (Date.now() - lastDrag < 350) return;

        const card = e.target.closest(".film-card");

        if (!card) return;

        const index = Number(card.dataset.index);

        if (index === current) {
            playFilm();
        } else {
            selectFilm(index);
        }

    });

    prev.addEventListener("click", () => selectFilm(current - 1));
    next.addEventListener("click", () => selectFilm(current + 1));

    document.getElementById("film-view")
        .addEventListener("click", playFilm);

    document.getElementById("film-player-close")
        .addEventListener("click", () => player.close());

    player.addEventListener("close", () => {
        fullVideo.pause();
        fullVideo.removeAttribute("src");
        fullVideo.load();
    });

    // Keyboard controls

    section.addEventListener("keydown", (e) => {
        if (player.open) return;

        if (e.key === "ArrowRight") {
            e.preventDefault();
            selectFilm(current + 1);
        }

        if (e.key === "ArrowLeft") {
            e.preventDefault();
            selectFilm(current - 1);
        }
    });

    // Open Filming page from All Projects

    document.addEventListener("click", (e) => {

        const card = e.target.closest(".work-card");

        if (!card || !/filmmaking|filming|video\s*editing/i.test(card.textContent)) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        work.hidden = true;
        section.hidden = false;

        window.scrollTo(0, 0);

        requestAnimationFrame(() => selectFilm(0));

    }, true);

    // Back to All Projects

    document.getElementById("film-back")
        .addEventListener("click", () => {

            if (player.open) player.close();

            section.hidden = true;
            work.hidden = false;

            window.scrollTo(0, 0);
        });

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            if (player.open) player.close();
            section.hidden = true;
        }, true);
    });

    window.addEventListener("resize", () => {
        if (!section.hidden) moveTrack();
    });

})();
// =========================
// UI / UX DIGITAL WORLDS
// =========================

