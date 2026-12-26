/* PORTO — js/12-fruvia-web.js */
;(() => {

    const project = document.getElementById(
        "fruvia-web-project"
    );

    const lightbox = document.getElementById(
        "fw-lightbox"
    );

    const lightboxImage = document.getElementById(
        "fw-lightbox-image"
    );

    const lightboxCaption = document.getElementById(
        "fw-lightbox-caption"
    );

    if (!project || !lightbox ||
        !lightboxImage || !lightboxCaption) return;


    let lastImage = null;

    const images = project.querySelectorAll(
        "figure img, .fw-final-image"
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

            lightbox.classList.toggle(
                "fw-long-image",
                image.classList.contains("fw-long") ||
                image.closest(".fw-homepage") !== null
            );

            if (!lightbox.open) {
                lightbox.showModal();
            }

            lightbox.scrollTop = 0;

        }


        image.addEventListener("click", openImage);

        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openImage();

            }

        });

    });


    lightbox.querySelector(".fw-lightbox-close")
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

        lightbox.classList.remove("fw-long-image");

        if (lastImage && !project.hidden) {

            lastImage.focus();

        }

    });

})();
