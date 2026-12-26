/* PORTO — js/09-parkour.js */
;(() => {

    const project = document.getElementById("parkour-project");

    if (!project) return;

    const visual = project.querySelector(".pk-hero-visual");
    const heroImage = visual?.querySelector("img");

    // 3D HERO MOVEMENT

    if (visual && heroImage) {

        visual.addEventListener("pointermove", (e) => {

            if (
                e.pointerType === "touch" ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
            ) return;

            const rect = visual.getBoundingClientRect();

            const x =
                (e.clientX - rect.left) / rect.width - 0.5;

            const y =
                (e.clientY - rect.top) / rect.height - 0.5;

            heroImage.style.setProperty(
                "--pk-rx", `${-y * 20}deg`
            );

            heroImage.style.setProperty(
                "--pk-ry", `${x * 25}deg`
            );

        });

        visual.addEventListener("pointerleave", () => {

            heroImage.style.setProperty("--pk-rx", "0deg");
            heroImage.style.setProperty("--pk-ry", "0deg");

        });

    }


    // IMAGE LIGHTBOX

    const lightbox = document.getElementById("pk-lightbox");

    const preview = document.getElementById(
        "pk-lightbox-image"
    );

    const caption = document.getElementById(
        "pk-lightbox-caption"
    );

    function openImage(image) {

        if (lightbox.open) return;

        preview.src = image.src;
        preview.alt = image.alt;

        caption.textContent = image.alt;

        lightbox.showModal();

    }

    project.querySelectorAll("figure img")
        .forEach(image => {

            image.tabIndex = 0;
            image.setAttribute("role", "button");

            image.addEventListener("click", () => {

                openImage(image);

            });

            image.addEventListener("keydown", (e) => {

                if (e.key === "Enter" || e.key === " ") {

                    e.preventDefault();

                    openImage(image);

                }

            });

        });

    lightbox.querySelector(".pk-lightbox-close")
        .addEventListener("click", () => {

            lightbox.close();

        });

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            lightbox.close();

        }

    });

})();
