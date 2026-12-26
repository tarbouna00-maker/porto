/* PORTO — js/11-you-matter.js */
;(() => {

    const project = document.getElementById(
        "you-matter-project"
    );

    const lightbox = document.getElementById(
        "ym-lightbox"
    );

    const lightboxImage = document.getElementById(
        "ym-lightbox-image"
    );

    const lightboxCaption = document.getElementById(
        "ym-lightbox-caption"
    );

    if (!project || !lightbox ||
        !lightboxImage || !lightboxCaption) return;


    let lastImage = null;

    const images = project.querySelectorAll(
        ".ym-research img, .ym-pair img, " +
        ".ym-devices img, .ym-final-mockup"
    );


    images.forEach(image => {

        image.tabIndex = 0;

        image.setAttribute("role", "button");

        image.setAttribute(
            "aria-label",
            "View " + image.alt
        );


        function openImage() {

            lastImage = image;

            lightboxImage.src = image.currentSrc || image.src;

            lightboxImage.alt = image.alt;

            lightboxCaption.textContent = image.alt;

            if (!lightbox.open) {
                lightbox.showModal();
            }

        }

        image.addEventListener("click", openImage);

        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openImage();

            }

        });

    });


    lightbox.querySelector(".ym-lightbox-close")
        .addEventListener("click", () => {

            lightbox.close();

        });


    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });


    lightbox.addEventListener("close", () => {

        lightboxImage.removeAttribute("src");

        if (lastImage && !project.hidden) {

            lastImage.focus();

        }

    });

})();
