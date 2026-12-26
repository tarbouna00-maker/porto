/* PORTO — js/14-art-gallery.js */
;(() => {

    function initArtGallery() {

        const gallery = document.getElementById("art-motion-gallery");
        const work = document.getElementById("work");

        if (!gallery || !work || gallery.dataset.ready) return;

        gallery.dataset.ready = "true";

        const get = id => document.getElementById(id);

        const pages = {

            home: get("am-home"),
            motif: get("am-motif"),
            paint: get("am-paint")

        };

        const motifs = [

            {
                src: "assets/motif/Untitled-2-02.jpg",
                title: "Framed medallion"
            },

            {
                src: "assets/motif/Untitled-2-03.jpg",
                title: "Open wreath"
            },

            {
                src: "assets/motif/Untitled-2-04.jpg",
                title: "Rose & Lion"
            },

            {
                src: "assets/motif/Untitled-22-03.jpg",
                title: "Interlaced medallion"
            }

        ];

        const paints = [

            {
                src: "assets/paint repaimt/Screenshot 2026-10-02 180820.png",
                title: "Pencil study"
            },

            {
                src: "assets/paint repaimt/Screenshot 2026-10-02 180828.png",
                title: "Line & shading"
            },

            {
                src: "assets/paint repaimt/Screenshot 2026-10-02 180833.png",
                title: "Color exploration"
            },

            {
                src: "assets/paint repaimt/Screenshot 2026-10-02 180838.png",
                title: "Final repaint"
            }

        ];

        let currentPage = "home";

        let selected = 0;
        let paintIndex = 0;

        let angle = 0.35;

        let paused = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let animationID = 0;
        let lastTime = 0;

        let paintTimer = null;

        const orbit = get("am-orbit");

        const positions = motifs.map(() => ({

            x: 0,
            y: 0,
            scale: 0.5,
            rotation: 0

        }));


        // CREATE MOTIF CARDS

        const cards = motifs.map((motif, index) => {

            const card = document.createElement("button");

            card.className = "am-orbit-card";
            card.type = "button";

            const image = document.createElement("img");

            image.src = motif.src;
            image.alt = motif.title;

            card.appendChild(image);

            card.addEventListener("click", () => {

                if (selected === index) {

                    openLightbox(motif.src, motif.title);

                } else {

                    selectMotif(index);

                }

            });

            orbit.appendChild(card);

            return card;

        });


        // SELECT MOTIF

        function selectMotif(index) {

            selected =
                (index + motifs.length) % motifs.length;

            cards.forEach((card, i) => {

                card.classList.toggle("active", i === selected);

                card.setAttribute("aria-pressed", i === selected);

            });

            get("am-motif-title").textContent =
                motifs[selected].title;

            get("am-motif-counter").textContent =
                String(selected + 1).padStart(2, "0") + " / 04";

        }


        // ORBIT ANIMATION

        function animateOrbit(time) {

            if (gallery.hidden || currentPage !== "motif") {

                animationID = 0;

                return;

            }

            const dt = Math.min(
                (time - lastTime) / 1000,
                0.05
            ) || 0.016;

            lastTime = time;

            if (
                !paused &&
                !orbit.matches(":hover") &&
                !get("am-lightbox").open
            ) {

                angle += dt * 0.24;

            }

            const others = cards
                .map((_, i) => i)
                .filter(i => i !== selected);

            const width = orbit.clientWidth;
            const height = orbit.clientHeight;

            const mobile = width < 600;

            cards.forEach((card, i) => {

                const active = i === selected;

                const a =
                    angle +
                    others.indexOf(i) * Math.PI * 2 / 3;

                const target = {

                    x: active ? 0 :
                        Math.cos(a) * width *
                        (mobile ? 0.30 : 0.37),

                    y: active ? 0 :
                        Math.sin(a) * height * 0.31,

                    scale: active ? 1 :
                        mobile ? 0.43 : 0.55,

                    rotation: active ? 0 :
                        Math.cos(a) * 13

                };

                const p = positions[i];

                const easing = 1 - Math.exp(-dt * 8);

                Object.keys(target).forEach(key => {

                    p[key] +=
                        (target[key] - p[key]) * easing;

                });

                card.style.transform = `
                    translate(-50%, -50%)
                    translate(${p.x}px, ${p.y}px)
                    rotate(${p.rotation}deg)
                    scale(${p.scale})
                `;

                card.style.zIndex =
                    active ? 8 : 3 + Math.round(Math.sin(a));

            });

            animationID =
                requestAnimationFrame(animateOrbit);

        }

        get("am-prev").onclick = () => {

            selectMotif(selected - 1);

        };

        get("am-next").onclick = () => {

            selectMotif(selected + 1);

        };

        function updatePauseLabel() {

            get("am-pause").textContent =
                paused ? "▶ Resume orbit" : "Ⅱ Pause orbit";

        }

        get("am-pause").onclick = () => {

            paused = !paused;

            updatePauseLabel();

        };

        updatePauseLabel();

        selectMotif(0);


        // PAINT FILMSTRIP

        const film = get("am-film");

        paints.forEach((paint, index) => {

            const button = document.createElement("button");

            button.type = "button";

            const img = document.createElement("img");

            img.src = paint.src;
            img.alt = paint.title;

            const label = document.createElement("span");

            label.textContent = paint.title;

            button.append(img, label);

            button.onclick = () => {

                stopProcess();

                selectPaint(index);

            };

            film.appendChild(button);

        });


        // SELECT PAINT

        function selectPaint(index) {

            paintIndex = Math.max(0, Math.min(3, index));

            const paint = paints[paintIndex];

            const image = get("am-main-paint");

            image.classList.remove("am-enter");

            image.loading = "lazy";
            image.decoding = "async";
            image.src = paint.src;
            image.alt = paint.title;

            void image.offsetWidth;

            image.classList.add("am-enter");

            get("am-paint-title").textContent = paint.title;

            get("am-paint-label").textContent = paint.title;

            get("am-paint-counter").textContent =
                String(paintIndex + 1).padStart(2, "0") + " / 04";

            get("am-scrub").value = paintIndex;

            Array.from(film.children).forEach((button, i) => {

                button.classList.toggle(
                    "active",
                    i === paintIndex
                );

            });

        }


        // PLAY PAINTING PROCESS

        function stopProcess() {

            clearInterval(paintTimer);

            paintTimer = null;

            get("am-play").textContent = "▶ Play process";

        }

        get("am-play").onclick = () => {

            if (paintTimer) {

                stopProcess();

                return;

            }

            if (paintIndex === 3) {

                selectPaint(0);

            }

            get("am-play").textContent = "Ⅱ Pause process";

            paintTimer = setInterval(() => {

                if (paintIndex >= 3) {

                    stopProcess();

                    return;

                }

                selectPaint(paintIndex + 1);

            }, 1500);

        };

        get("am-scrub").oninput = event => {

            stopProcess();

            selectPaint(Number(event.target.value));

        };

        selectPaint(0);


        // IMAGE LIGHTBOX

        const lightbox = get("am-lightbox");

        function openLightbox(src, title) {

            stopProcess();

            get("am-large").src = src;

            get("am-large").alt = title;

            get("am-caption").textContent = title;

            lightbox.showModal();

        }

        get("am-close").onclick = () => {

            lightbox.close();

        };

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {

                lightbox.close();

            }

        });

        get("am-main-paint").onclick = () => {

            openLightbox(
                paints[paintIndex].src,
                paints[paintIndex].title
            );

        };

        get("am-reference").onclick = () => {

            openLightbox(
                "assets/paint repaimt/Screenshot 2026-10-02 180803.png",
                "Reference artwork"
            );

        };


        // SHOW PAGE

        function showPage(page) {

            stopProcess();

            cancelAnimationFrame(animationID);

            animationID = 0;

            currentPage = page;

            Object.keys(pages).forEach(key => {

                pages[key].hidden = key !== page;

            });

            if (page === "motif") {

                lastTime = 0;

                animationID =
                    requestAnimationFrame(animateOrbit);

            }

            window.scrollTo(0, 0);

        }


        // OPEN ART GALLERY CARD

        window.addEventListener("click", event => {

            const card =
                event.target.closest?.("[data-art-gallery]");

            if (!card) return;

            event.preventDefault();

            event.stopImmediatePropagation();

            work.hidden = true;

            gallery.hidden = false;

            showPage("home");

        }, true);


        // OPEN MOTIF / PAINT

        gallery.querySelectorAll("[data-am-open]")
            .forEach(button => {

                button.onclick = () => {

                    showPage(button.dataset.amOpen);

                };

            });


        // CLOSE GALLERY

        function closeGallery(backToWork) {

            stopProcess();

            cancelAnimationFrame(animationID);

            animationID = 0;

            if (lightbox.open) {

                lightbox.close();

            }

            gallery.hidden = true;

            if (backToWork) {

                work.hidden = false;

                window.scrollTo(0, 0);

            }

        }


        // BACK BUTTONS

        gallery.querySelectorAll("[data-am-back]")
            .forEach(button => {

                button.onclick = () => {

                    if (button.dataset.amBack === "work") {

                        closeGallery(true);

                    } else {

                        showPage("home");

                    }

                };

            });


        // EXISTING SITE NAVIGATION

        window.addEventListener("click", event => {

            if (
                !gallery.hidden &&
                event.target.closest?.(
                    ".portfolio-nav a, .portfolio-nav button"
                )
            ) {

                closeGallery(false);

            }

        }, true);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initArtGallery
        );

    } else {

        initArtGallery();

    }

})();
