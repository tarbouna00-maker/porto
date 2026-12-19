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

;(() => {
    const canvas = document.createElement("canvas");
    document.body.appendChild(canvas);

    Object.assign(canvas.style, {
        position: "fixed",
        inset: "0",
        pointerEvents: "none",
        zIndex: "10000"
    });

    const ctx = canvas.getContext("2d");
    const trail = [];
    const particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    document.addEventListener("pointermove", (e) => {
        trail.push({
            x: e.clientX,
            y: e.clientY,
            life: 1
        });

        if (trail.length > 45) trail.shift();
    });

    document.addEventListener("click", (e) => {
        for (let i = 0; i < 35; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 7 + 2;

            particles.push({
                x: e.clientX,
                y: e.clientY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                hue: Math.random() * 360
            });
        }

        if (particles.length > 300) {
            particles.splice(0, particles.length - 300);
        }
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "lighter";

        trail.forEach(p => p.life -= 0.025);

        while (trail.length && trail[0].life <= 0) {
            trail.shift();
        }

        for (let i = 1; i < trail.length; i++) {
            const p = trail[i];
            const prev = trail[i - 1];
            const hue = (i * 12 + performance.now() * 0.15) % 360;

            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(p.x, p.y);

            ctx.lineCap = "round";
            ctx.lineWidth = Math.max(1, p.life * 12);
            ctx.strokeStyle = `hsla(${hue},100%,65%,${p.life})`;
            ctx.shadowColor = `hsl(${hue},100%,60%)`;
            ctx.shadowBlur = 25;
            ctx.stroke();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];

            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.018;

            if (p.life <= 0) {
                particles.splice(i, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.life * 4, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue},100%,65%,${p.life})`;
            ctx.shadowColor = `hsl(${p.hue},100%,60%)`;
            ctx.shadowBlur = 20;
            ctx.fill();
        }

        requestAnimationFrame(animate);
    }

    animate();
})();