/* Load deferred media when its page is opened. Compatible with file:// and GitHub Pages. */
;(() => {
    const pages = ["about", "advertising-projects", "amanda-project"];
    function hydrate(section) {
        if (section.hidden || section.style.display === "none") return;
        section.querySelectorAll("[data-portfolio-frame-src]").forEach(frame => {
            frame.src = frame.dataset.portfolioFrameSrc;
            delete frame.dataset.portfolioFrameSrc;
        });
        section.querySelectorAll("[data-portfolio-video-src]").forEach(video => {
            video.preload = "metadata";
            video.src = video.dataset.portfolioVideoSrc;
            delete video.dataset.portfolioVideoSrc;
        });
    }
    pages.forEach(id => {
        const section = document.getElementById(id);
        if (!section) return;
        hydrate(section);
        new MutationObserver(() => hydrate(section)).observe(section, {
            attributes: true,
            attributeFilter: ["hidden", "style"]
        });
    });
})();
