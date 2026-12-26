/* PORTO — js/04-packaging.js */
;(() => {
    const packaging = document.getElementById("packaging-projects");
    const work = document.getElementById("work");
    const footer = document.getElementById("site-footer");

    const button = [...document.querySelectorAll(".work-card")]
        .find(card => /packaging/i.test(card.textContent));

    if (!button || !packaging || !work) return;

    const card = packaging.querySelector(".pack-card");

    button.addEventListener("click", e => {
        e.preventDefault();
        e.stopImmediatePropagation();

        work.hidden = true;
        packaging.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);
    }, true);

    document.addEventListener("pointermove", e => {
        if (packaging.hidden) return;

        const x = (e.clientX / innerWidth - 0.5) * 2;
        const y = (e.clientY / innerHeight - 0.5) * 2;

        card.style.setProperty("--pack-x", `${-y * 10}deg`);
        card.style.setProperty("--pack-y", `${x * 12}deg`);
    });

    document.getElementById("back-packaging").onclick = () => {
        packaging.hidden = true;
        work.hidden = false;
        window.scrollTo(0, 0);
    };

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            packaging.hidden = true;
        });
    });
})();
;(() => {

    const packaging = document.getElementById("packaging-projects");
    const project = document.getElementById("nescafe-project");
    const view = document.getElementById("view-nescafe");
    const footer = document.getElementById("site-footer");

    if (!packaging || !project || !view) return;

    packaging.after(project);

    // OPEN PROJECT

    view.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopImmediatePropagation();

        packaging.hidden = true;
        project.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);

        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            project.animate([
                { opacity: 0, transform: "translateY(30px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], {
                duration: 700,
                easing: "ease-out"
            });
        }

    }, true);

    // BACK TO PACKAGING

    function backToPackaging() {

        project.hidden = true;
        packaging.hidden = false;

        window.scrollTo(0, 0);

    }

    document.getElementById("back-nescafe")
        .addEventListener("click", backToPackaging);

    document.getElementById("close-nescafe")
        .addEventListener("click", backToPackaging);

    // NAVIGATION

    document.querySelectorAll(".portfolio-nav a")
        .forEach(link => {

            link.addEventListener("click", () => {
                project.hidden = true;
            }, true);

        });

    // 3D IMAGE HOVER

    const visual = project.querySelector(".nc-visual");
    const image = visual.querySelector("img");

    visual.addEventListener("pointermove", (e) => {

        const rect = visual.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        image.style.setProperty("--nc-x", `${-y * 20}deg`);
        image.style.setProperty("--nc-y", `${x * 25}deg`);

    });

    visual.addEventListener("pointerleave", () => {

        image.style.setProperty("--nc-x", "0deg");
        image.style.setProperty("--nc-y", "0deg");

    });

})();
