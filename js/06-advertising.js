/* PORTO — js/06-advertising.js */
;(() => {

    const advertising = document.getElementById("advertising-projects");
    const work = document.getElementById("work");
    const footer = document.getElementById("site-footer");

    const card = [...document.querySelectorAll(".work-card")]
        .find(card => /advertising/i.test(card.textContent));

    if (!advertising || !work || !card) return;

    // OPEN ADVERTISING

    card.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopImmediatePropagation();

        work.hidden = true;
        advertising.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);

        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            advertising.animate([
                { opacity: 0, transform: "translateY(35px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], {
                duration: 800,
                easing: "ease-out"
            });
        }

    }, true);

    // CAMPAIGN FILMS

    const films = advertising.querySelectorAll(".ad-film");

    films.forEach(film => {

        const video = film.querySelector("video");
        const play = film.querySelector(".ad-play");

        play.setAttribute("aria-label", "Play campaign film");

        play.addEventListener("click", () => {

            advertising.querySelectorAll("video").forEach(other => {
                if (other !== video) other.pause();
            });

            video.controls = true;

            video.play().then(() => {
                play.hidden = true;
            }).catch(() => {
                play.hidden = false;
                video.controls = false;
            });

        });

        video.addEventListener("ended", () => {
            play.hidden = false;
            video.controls = false;
        });

    });

    // STOP ALL VIDEOS

    function stopFilms() {

        films.forEach(film => {

            const video = film.querySelector("video");

            video.pause();
            video.controls = false;
            film.querySelector(".ad-play").hidden = false;

        });

    }

    // BACK BUTTON

    document.getElementById("back-advertising")
        .addEventListener("click", () => {

            stopFilms();

            advertising.hidden = true;
            work.hidden = false;

            window.scrollTo(0, 0);

        });

    // NAVBAR

    document.querySelectorAll(".portfolio-nav a")
        .forEach(link => {

            link.addEventListener("click", () => {
                stopFilms();
                advertising.hidden = true;
            }, true);

        });

    // 3D HOVER EFFECT

    const visual = advertising.querySelector(".ad-visual");
    const artwork = advertising.querySelector(".ad-artwork");

    visual.addEventListener("pointermove", (e) => {

        const rect = visual.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;

        artwork.style.setProperty("--ad-x", `${-y * 18}deg`);
        artwork.style.setProperty("--ad-y", `${x * 22}deg`);

    });

    visual.addEventListener("pointerleave", () => {

        artwork.style.setProperty("--ad-x", "0deg");
        artwork.style.setProperty("--ad-y", "0deg");

    });

})();
// AMANDA MILANO — PROJECT INTERACTION

;(() => {
    const advertising = document.getElementById("advertising-projects");
    const project = document.getElementById("amanda-project");
    const open = document.getElementById("explore-amanda");

    if (!advertising || !project || !open) return;

    function stopVideos(section) {
        section.querySelectorAll("video").forEach(video => {
            video.pause();
            video.currentTime = 0;
            video.controls = false;
        });

        section.querySelectorAll(".am-play, .ad-play").forEach(button => {
            button.hidden = false;
        });
    }

    // Open Amanda project

    open.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();

        stopVideos(advertising);

        advertising.hidden = true;
        project.hidden = false;

        window.scrollTo(0, 0);

        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            project.animate([
                { opacity: 0, transform: "translateY(35px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], {
                duration: 800,
                easing: "ease-out"
            });
        }
    }, true);

    // Back to Advertising

    function closeProject() {
        stopVideos(project);

        project.hidden = true;
        advertising.hidden = false;

        window.scrollTo(0, 0);
    }

    ["back-amanda", "close-amanda"].forEach(id => {
        document.getElementById(id)
            ?.addEventListener("click", closeProject);
    });

    // Video controls

    project.querySelectorAll(".am-film").forEach(film => {
        const video = film.querySelector("video");
        const play = film.querySelector(".am-play");

        if (!video || !play) return;

        play.addEventListener("click", () => {

            project.querySelectorAll("video").forEach(other => {
                if (other !== video) other.pause();
            });

            video.controls = true;

            video.play().then(() => {
                play.hidden = true;
            }).catch(() => {
                play.hidden = false;
                video.controls = false;
            });
        });

        video.addEventListener("ended", () => {
            play.hidden = false;
            video.controls = false;
        });
    });

    // 3D image movement

    const visual = project.querySelector(".am-hero-visual");
    const image = visual?.querySelector("img");

    if (visual && image) {
        visual.addEventListener("pointermove", (e) => {
            const rect = visual.getBoundingClientRect();

            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            image.style.setProperty("--am-x", `${-y * 20}deg`);
            image.style.setProperty("--am-y", `${x * 25}deg`);
        });

        visual.addEventListener("pointerleave", () => {
            image.style.setProperty("--am-x", "0deg");
            image.style.setProperty("--am-y", "0deg");
        });
    }

    // Navigation

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            stopVideos(project);
            project.hidden = true;
        }, true);
    });

})();
// INTERACTIVE CINEMATIC FILM STRIP

