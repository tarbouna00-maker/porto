/* PORTO — js/10-shop-expert.js */
;(() => {

    const project = document.getElementById("shop-expert-project");

    const lightbox = document.getElementById("se-lightbox");

    const lightboxImage = document.getElementById(
        "se-lightbox-image"
    );

    const lightboxCaption = document.getElementById(
        "se-lightbox-caption"
    );

    if (!project || !lightbox || !lightboxImage || !lightboxCaption) return;

    const closeButton = lightbox.querySelector(
        ".se-lightbox-close"
    );

    const images = project.querySelectorAll(
        ".se-grid img, .se-presentation img"
    );

    let lastImage = null;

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


    closeButton.addEventListener("click", () => {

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
