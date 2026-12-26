/* PORTO — js/08-uiux-worlds.js */
;(() => {

    const hub = document.getElementById("uiux-projects");
    const work = document.getElementById("work");
    const stage = document.getElementById("ux-stage");
    const footer = document.getElementById("site-footer");
    const status = document.getElementById("ux-status");

    if (!hub || !work || !stage) return;

    const projects = [...hub.querySelectorAll(".ux-project")];

    const detailIDs = [
        "parkour-project",
        "shop-expert-project",
        "you-matter-project",
        "fruvia-web-project"
    ];

    let statusTimer;

    // Hide project details

    function hideDetails() {

        detailIDs.forEach(id => {

            const detail = document.getElementById(id);

            if (detail) detail.hidden = true;

        });

    }

    // Open UI/UX page

    function openHub() {

        hideDetails();

        work.hidden = true;
        hub.hidden = false;

        if (footer) footer.hidden = false;

        status.hidden = true;

        window.scrollTo(0, 0);

        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {

            hub.animate([
                {
                    opacity: 0,
                    transform: "translateY(30px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ], {
                duration: 700,
                easing: "ease-out"
            });

        }

    }

    // Connect All Projects UI/UX card

    document.addEventListener("click", (e) => {

        const card = e.target.closest(".work-card");

        if (!card) return;

        if (!/ui[\s/&-]*ux|user experience/i.test(card.textContent)) {
            return;
        }

        e.preventDefault();
        e.stopImmediatePropagation();

        openHub();

    }, true);


    // Back to All Projects

    document.getElementById("ux-back")
        .addEventListener("click", () => {

            hideDetails();

            hub.hidden = true;
            work.hidden = false;

            status.hidden = true;

            window.scrollTo(0, 0);

        });


    // 3D parallax movement

    stage.addEventListener("pointermove", (e) => {

        if (
            e.pointerType === "touch" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
        ) return;

        const rect = stage.getBoundingClientRect();

        const x =
            (e.clientX - rect.left) / rect.width - 0.5;

        const y =
            (e.clientY - rect.top) / rect.height - 0.5;

        projects.forEach((project, index) => {

            const depth = 18 + index * 5;

            project.style.setProperty(
                "--ux-x", x * depth + "px"
            );

            project.style.setProperty(
                "--ux-y", y * depth + "px"
            );

            project.style.setProperty(
                "--ux-rx", -y * 12 + "deg"
            );

            project.style.setProperty(
                "--ux-ry", x * 12 + "deg"
            );

        });

    });


    // Reset 3D movement

    stage.addEventListener("pointerleave", () => {

        projects.forEach(project => {

            project.style.setProperty("--ux-x", "0px");
            project.style.setProperty("--ux-y", "0px");

            project.style.setProperty("--ux-rx", "0deg");
            project.style.setProperty("--ux-ry", "0deg");

        });

    });


    // Open each project

    projects.forEach(project => {

        project.addEventListener("click", () => {

            const id = project.dataset.uxTarget;
            const detail = document.getElementById(id);

            if (!detail) {

                status.textContent =
                    "Project details coming soon.";

                status.hidden = false;

                clearTimeout(statusTimer);

                statusTimer = setTimeout(() => {
                    status.hidden = true;
                }, 2200);

                return;
            }

            hideDetails();

            status.hidden = true;
            hub.hidden = true;
            detail.hidden = false;

            window.scrollTo(0, 0);

        });

    });


    // Return from project details

    document.addEventListener("click", (e) => {

        if (!e.target.closest("[data-ux-back]")) return;

        e.preventDefault();

        openHub();

    });


    // Navbar navigation

    document.querySelectorAll(".portfolio-nav a")
        .forEach(link => {

            link.addEventListener("click", () => {

                hub.hidden = true;
                status.hidden = true;

                hideDetails();

            }, true);

        });

})();
// =========================
// PARKOUR PROJECT INTERACTION
// =========================

