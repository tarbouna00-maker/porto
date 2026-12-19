const duration = 2000;
const start = performance.now();

function loading(now) {

    const elapsed = now - start;

    const percent = Math.min(
        Math.floor((elapsed / duration) * 100),
        100
    );

    document.getElementById("number").textContent =
        String(percent).padStart(2, "0");

    document.getElementById("progress").style.width =
        percent + "%";

    if (percent < 100) {
        requestAnimationFrame(loading);
    } else {
        document.getElementById("loader")
            .classList.add("hide");

        document.body.style.overflow = "auto";
    }
}

requestAnimationFrame(loading);
function enterPortfolio() {
    document.querySelector(".welcome-scene")
        .classList.add("entering");
}