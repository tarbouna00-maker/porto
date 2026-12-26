/* PORTO — js/13-motion-graphics.js */
;(() => {

    const section = document.getElementById(
        "motion-lab-project"
    );

    const stage = document.getElementById("ml-stage");

    const container = document.getElementById("ml-videos");

    const player = document.getElementById("ml-player");

    const mainVideo = document.getElementById("ml-main-video");

    const playButton = document.getElementById("ml-play");

    const errorText = document.getElementById("ml-error");

    const work = document.getElementById("work");

    const pauseButton = document.getElementById(
        "ml-pause-orbit"
    );

    const mobile = window.matchMedia("(max-width: 850px)");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (!section || !stage || !container ||
        !player || !mainVideo || !work) return;

    if (section.dataset.mlInitialized) return;

    section.dataset.mlInitialized = "true";


    // ==============================
    // VIDEO FILES
    // ==============================

   const videos = [

    {
        title: "Motion Animation",
        description: "Shape and motion study",
        file: "Comp 1 (2).mp4"
    },

    {
        title: "Kinetic Typography",
        description: "Animated typography",
        file: "Comp 1.mp4"
    },

    {
        title: "DMC Drama Promo",
        description: "Motion graphics promo",
        file: "dmc drama promo.mp4"
    },

    {
        title: "Dubai Earth",
        description: "Travel motion graphics",
        file: "dubai earth.mp4"
    },

    {
        title: "Hello Spring",
        description: "Typography animation",
        file: "finish.mp4"
    },

    {
        title: "AOU Animation",
        description: "Illustration and animation",
        file: "JURY.mp4"
    },

    {
        title: "Logo Animation",
        description: "Animated visual identity",
        file: "LOGO ANIMATION.mp4"
    },

    {
        title: "Brand Motion",
        description: "Logo and graphic animation",
        file: "maram 1.mp4"
    },

    {
        title: "Motion Design Study",
        description: "Animation project",
        file: "mta 23511529.mp4"
    },

    {
        title: "Welcome Animation",
        description: "Animated title design",
        file: "VID-20250326-WA0000.mp4"
    }

];


    let selected = 0;

    let angle = -Math.PI / 2;

    let lastTime = 0;

    let orbitPaused = reducedMotion.matches;

    let hovering = false;

    let flying = false;

    let flightAnimation = null;

    let animationFrame = null;

    const cards = [];


    // ==============================
    // LOAD VIDEO
    // ==============================

    function loadVideo(videoElement, item, onError) {

        videoElement.pause();

        videoElement.removeAttribute("src");

        videoElement.replaceChildren();

        const files = [
            item.file,
            item.fallback
        ].filter(Boolean);

        files.forEach((file, index) => {

            const source = document.createElement("source");

            source.src = "assets/cv/" + encodeURIComponent(file);

            if (index === files.length - 1 && onError) {

                source.addEventListener("error", onError, {
                    once: true
                });

            }

            videoElement.appendChild(source);

        });

        videoElement.load();

    }


    // ==============================
    // CREATE 10 VIDEO THUMBNAILS
    // ==============================

    function createCards() {

        if (cards.length) return;

        videos.forEach((item, index) => {

            const card = document.createElement("button");

            card.type = "button";

            card.className = "ml-video-card";

            card.setAttribute("aria-label", item.title);

            card.setAttribute("aria-pressed", "false");


            const preview = document.createElement("video");

            preview.muted = true;

            preview.defaultMuted = true;

            preview.loop = true;

            preview.playsInline = true;

            preview.preload = "metadata";

            loadVideo(preview, item);


            const name = document.createElement("span");

            name.className = "ml-card-name";

            name.textContent = item.title;


            card.append(preview, name);

            container.appendChild(card);

            cards.push(card);


            // Hover preview

            card.addEventListener("mouseenter", () => {

                hovering = true;

                preview.play().catch(() => {});

            });

            card.addEventListener("mouseleave", () => {

                hovering = false;

                preview.pause();

            });


            // Keyboard preview

            card.addEventListener("focus", () => {

                hovering = true;

            });

            card.addEventListener("blur", () => {

                hovering = false;

                preview.pause();

            });


            // Click video

            card.addEventListener("click", () => {

                selectVideo(index, true, card);

            });

        });

    }


    // ==============================
    // VIDEO ORBIT MOVEMENT
    // ==============================

    function positionCards() {

        if (mobile.matches) return;

        const width = stage.clientWidth;

        const height = stage.clientHeight;

        if (!width || !height || !cards.length) return;

        const cardWidth = cards[0].offsetWidth;

        const cardHeight = cards[0].offsetHeight;

        const radiusX = width / 2 - cardWidth / 2 - 12;

        const radiusY = height / 2 - cardHeight / 2 - 12;


        cards.forEach((card, index) => {

            if (card.classList.contains("ml-flying")) return;

            const position =
                angle + index * (Math.PI * 2 / videos.length);

            const cos = Math.cos(position);

            const sin = Math.sin(position);


            // Rounded rectangular orbit

            const x = Math.sign(cos) *
                Math.pow(Math.abs(cos), 0.65);

            const y = Math.sign(sin) *
                Math.pow(Math.abs(sin), 0.65);


            card.style.left =
                width / 2 + x * radiusX + "px";

            card.style.top =
                height / 2 + y * radiusY + "px";

        });

    }


    function animate(time) {

        if (section.hidden) {

            animationFrame = null;

            lastTime = 0;

            return;

        }

        const delta = lastTime
            ? Math.min(time - lastTime, 40)
            : 0;

        lastTime = time;


        if (
            !orbitPaused &&
            !hovering &&
            !flying &&
            !mobile.matches &&
            !reducedMotion.matches
        ) {

            angle += delta * 0.000095;

        }

        positionCards();

        animationFrame = requestAnimationFrame(animate);

    }


    function startOrbit() {

        if (animationFrame !== null) return;

        lastTime = 0;

        animationFrame = requestAnimationFrame(animate);

    }


    // ==============================
    // FLY VIDEO TO THE CENTER
    // ==============================

    function flyToCenter(card) {

        if (!card || mobile.matches ||
            reducedMotion.matches || !card.animate) return;

        if (flightAnimation) {

            flightAnimation.cancel();

        }

        const cardRect = card.getBoundingClientRect();

        const playerRect = player.getBoundingClientRect();

        const dx =
            playerRect.left + playerRect.width / 2 -
            cardRect.left - cardRect.width / 2;

        const dy =
            playerRect.top + playerRect.height / 2 -
            cardRect.top - cardRect.height / 2;

        const scale = playerRect.width / cardRect.width;

        flying = true;

        card.classList.add("ml-flying");


        const animation = card.animate([

            {
                transform: "translate(-50%, -50%) scale(1)",
                opacity: 1
            },

            {
                transform:
                    "translate(-50%, -50%) " +
                    "translate(" + dx + "px, " + dy + "px) " +
                    "scale(" + scale + ")",

                opacity: 0.15
            }

        ], {

            duration: 700,

            easing: "cubic-bezier(0.22, 1, 0.36, 1)"

        });


        flightAnimation = animation;

        function finish() {

            card.classList.remove("ml-flying");

            if (flightAnimation === animation) {

                flightAnimation = null;

                flying = false;

            }

            positionCards();

        }

        animation.onfinish = finish;

        animation.oncancel = finish;

    }


    // ==============================
    // SELECT & PLAY VIDEO
    // ==============================

    function selectVideo(index, autoplay = false, card = null) {

        selected =
            (index + videos.length) % videos.length;

        const item = videos[selected];


        cards.forEach((videoCard, i) => {

            videoCard.classList.toggle(
                "active",
                i === selected
            );

            videoCard.setAttribute(
                "aria-pressed",
                String(i === selected)
            );

            videoCard.querySelector("video").pause();

        });


        document.getElementById("ml-title").textContent =
            item.title;

        document.getElementById("ml-description").textContent =
            item.description;

        document.getElementById("ml-counter").textContent =
            String(selected + 1).padStart(2, "0") +
            " / " +
            String(videos.length).padStart(2, "0");


        errorText.hidden = true;

        playButton.hidden = false;


        loadVideo(mainVideo, item, () => {

            errorText.hidden = false;

        });

        mainVideo.muted = false;


        if (card) {

            flyToCenter(card);

        }


        if (autoplay) {

            playCurrent();

        }

    }


    // ==============================
    // PLAY AND PAUSE
    // ==============================

    function playCurrent() {

        mainVideo.play().catch(() => {

            playButton.hidden = false;

        });

    }


    playButton.addEventListener("click", playCurrent);

    document.getElementById("ml-watch")
        .addEventListener("click", playCurrent);


    mainVideo.addEventListener("playing", () => {

        playButton.hidden = true;

        errorText.hidden = true;

        const music = document.getElementById("bgMusic");

        if (music) music.pause();

    });


    mainVideo.addEventListener("pause", () => {

        playButton.hidden = false;

    });


    mainVideo.addEventListener("ended", () => {

        playButton.hidden = false;

    });


    mainVideo.addEventListener("error", () => {

        errorText.hidden = false;

    });


    // ==============================
    // PREVIOUS AND NEXT
    // ==============================

    document.getElementById("ml-prev")
        .addEventListener("click", () => {

            const index =
                (selected - 1 + videos.length) % videos.length;

            selectVideo(index, true, cards[index]);

        });


    document.getElementById("ml-next")
        .addEventListener("click", () => {

            const index =
                (selected + 1) % videos.length;

            selectVideo(index, true, cards[index]);

        });


    // ==============================
    // PAUSE ORBIT
    // ==============================

    function updateOrbitButton() {

        pauseButton.textContent = orbitPaused
            ? "Resume orbit"
            : "Pause orbit";

    }

    updateOrbitButton();

    pauseButton.addEventListener("click", () => {

        orbitPaused = !orbitPaused;

        updateOrbitButton();

    });


    // ==============================
    // OPEN FROM ALL PROJECTS
    // ==============================

    function openMotionLab() {

        work.hidden = true;

        section.hidden = false;

        const footer = document.getElementById("site-footer");

        if (footer) footer.hidden = false;

        if (!cards.length) {

            createCards();

            selectVideo(0);

        }

        positionCards();

        startOrbit();

        window.scrollTo(0, 0);

    }


   window.addEventListener("click", event => {

    const card = event.target.closest("[data-motion-lab]");

    if (!card) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    openMotionLab();

}, true);

    // ==============================
    // BACK TO PROJECTS
    // ==============================

    function closeMotionLab() {

        mainVideo.pause();

        cards.forEach(card => {

            card.querySelector("video").pause();

        });

        if (flightAnimation) flightAnimation.cancel();

        hovering = false;

        section.hidden = true;

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

        lastTime = 0;

    }


    document.getElementById("ml-back")
        .addEventListener("click", () => {

            closeMotionLab();

            work.hidden = false;

            window.scrollTo(0, 0);

        });


    document.querySelectorAll(".portfolio-nav a")
        .forEach(link => {

            link.addEventListener("click", () => {

                if (!section.hidden) {

                    closeMotionLab();

                }

            });

        });


    window.addEventListener("resize", positionCards);

})();
;(() => {

    const video = document.getElementById("ml-main-video");
    const status = document.getElementById("ml-watch");
    const statusText = document.getElementById("ml-status-text");

    if (!video || !status || !statusText) return;

    function updateStatus(text, playing = false) {

        statusText.textContent = text;

        status.classList.toggle("is-playing", playing);

    }

    video.addEventListener("playing", () => {
        updateStatus("NOW WATCHING", true);
    });

    video.addEventListener("pause", () => {
        updateStatus(
            video.currentTime > 0 ? "PAUSED" : "READY TO WATCH"
        );
    });

    video.addEventListener("ended", () => {
        updateStatus("FINISHED");
    });

    video.addEventListener("loadstart", () => {
        updateStatus("LOADING VIDEO");
    });

    video.addEventListener("loadeddata", () => {
        if (video.paused) {
            updateStatus("READY TO WATCH");
        }
    });

    video.addEventListener("error", () => {
        updateStatus("VIDEO UNAVAILABLE");
    });

})();
// ==================================
// ART IN MOTION
// ==================================

