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
    const welcome = document.getElementById("home");
    const scene = document.querySelector(".welcome-scene");
    const portfolio = document.getElementById("main-portfolio");

    if (!welcome || !scene || !portfolio) return;

    scene.classList.add("entering");

    setTimeout(() => {
        welcome.style.display = "none";
        portfolio.hidden = false;

        window.scrollTo(0, 0);

        portfolio.animate([
            {
                opacity: 0,
                transform: "scale(1.15)",
                filter: "blur(20px)"
            },
            {
                opacity: 1,
                transform: "scale(1)",
                filter: "blur(0px)"
            }
        ], {
            duration: 1200,
            easing: "cubic-bezier(.16,1,.3,1)"
        });

    }, 1000);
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
/* ===== SCREEN 03 — INTERACTIONS ===== */

;(() => {
    const screen = document.querySelector("#main-portfolio");
    const visual = document.querySelector(".hero-visual");
    const sculpture = document.querySelector(".hero-sculpture");

    if (!screen || !visual || !sculpture) return;

    // 3D Mouse Interaction

    visual.addEventListener("pointermove", (e) => {
        const rect = visual.getBoundingClientRect();

        const x = (e.clientX - rect.left - rect.width / 2) / 12;
        const y = (e.clientY - rect.top - rect.height / 2) / 12;

        sculpture.style.rotate = `y ${x}deg`;
        sculpture.style.translate = `${x}px ${y}px`;
    });

    visual.addEventListener("pointerleave", () => {
        sculpture.style.rotate = "y 0deg";
        sculpture.style.translate = "0px 0px";
    });

    sculpture.style.transition = "rotate 0.3s, translate 0.3s";

    // Interactive Typography

    screen.querySelectorAll(".hero-title span").forEach(word => {
        word.addEventListener("pointerenter", () => {
            word.animate([
                { scale: "1", rotate: "0deg" },
                { scale: "1.12", rotate: "-4deg" },
                { scale: "0.95", rotate: "2deg" },
                { scale: "1", rotate: "0deg" }
            ], {
                duration: 600,
                easing: "ease-out"
            });
        });
    });

    // Magnetic Buttons

    screen.querySelectorAll(".explore-btn, .talk-btn").forEach(btn => {
        btn.style.display = "inline-block";

        btn.addEventListener("pointermove", (e) => {
            const rect = btn.getBoundingClientRect();

            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.translate = `${x * 0.25}px ${y * 0.35}px`;
        });

        btn.addEventListener("pointerleave", () => {
            btn.style.translate = "0px 0px";
        });
    });

    // Interactive Stickers

    screen.querySelectorAll(".sticker").forEach(sticker => {
        sticker.addEventListener("click", () => {
            sticker.animate([
                { rotate: "0deg", scale: "1" },
                { rotate: "180deg", scale: "1.3" },
                { rotate: "360deg", scale: "1" }
            ], {
                duration: 800,
                easing: "cubic-bezier(.2,.8,.2,1)"
            });
        });
    });

    // Interactive Background

    screen.addEventListener("pointermove", (e) => {
        const rect = screen.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        screen.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px,
                #ff39b820,
                transparent 35%
            ),
            radial-gradient(
                ellipse at 75% 50%,
                #252136,
                #12121c 70%
            )
        `;
    });

})();
document.querySelectorAll(".hero-title > span").forEach((word) => {
    const text = word.textContent.trim();

    word.setAttribute("aria-label", text);

    word.innerHTML = [...text].map((letter, i) =>
        `<span class="letter" style="--i:${i}" aria-hidden="true">${letter}</span>`
    ).join("");
});
;(() => {
    const about = document.querySelector("#about");
    const character = document.querySelector(".character-wrapper");
    const eyes = document.querySelectorAll(".tracking-eye");

    if (!about || !character) return;

    document.addEventListener("pointermove", (e) => {

        eyes.forEach(eye => {
            const rect = eye.getBoundingClientRect();

            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);

            const angle = Math.atan2(y, x);

            const moveX = Math.cos(angle) * rect.width * 0.15;
            const moveY = Math.sin(angle) * rect.height * 0.08;

            eye.querySelector(".pupil").style.transform =
                `translate(${moveX}px, ${moveY}px)`;
        });

        const x = (e.clientX / window.innerWidth - 0.5) * 8;
        const y = (e.clientY / window.innerHeight - 0.5) * 5;

        character.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    document.documentElement.addEventListener("pointerleave", () => {
        character.style.transform = "none";

        eyes.forEach(eye => {
            eye.querySelector(".pupil").style.transform = "none";
        });
    });

    about.querySelectorAll(".about-sticker").forEach(sticker => {
        sticker.addEventListener("click", () => {
            sticker.animate([
                { rotate: "0deg", scale: "1" },
                { rotate: "180deg", scale: "1.3" },
                { rotate: "360deg", scale: "1" }
            ], {
                duration: 800,
                easing: "ease-out"
            });
        });
    });

})();
;(() => {
    const main = document.querySelector("#main-portfolio");
    const hero = document.querySelector(".portfolio-hero");
    const about = document.querySelector("#about");

    const homeLink = document.querySelector(
        '.portfolio-nav a[href="#main-portfolio"]'
    );

    const aboutLink = document.querySelector(
        '.portfolio-nav a[href="#about"]'
    );

    function showScreen(isAbout) {
        hero.hidden = isAbout;
        about.hidden = !isAbout;

        main.classList.toggle("about-active", isAbout);

        homeLink.classList.toggle("active", !isAbout);
        aboutLink.classList.toggle("active", isAbout);

        window.scrollTo({ top: 0, behavior: "instant" });

        const screen = isAbout ? about : hero;

        screen.animate([
            {
                opacity: 0,
                transform: "translateX(60px)",
                filter: "blur(15px)"
            },
            {
                opacity: 1,
                transform: "translateX(0)",
                filter: "blur(0)"
            }
        ], {
            duration: 850,
            easing: "cubic-bezier(.16,1,.3,1)"
        });
    }

    homeLink.addEventListener("click", (e) => {
        e.preventDefault();
        showScreen(false);
    });

    aboutLink.addEventListener("click", (e) => {
        e.preventDefault();
        showScreen(true);
    });
})();
;(() => {
    const cat = document.querySelector(".interactive-cat");
    if (!cat) return;

    const svg = cat.querySelector("svg");
    const pupils = cat.querySelectorAll(".cat-pupil");

    document.addEventListener("pointermove", (e) => {
        if (!cat.getClientRects().length) return;

        const matrix = svg.getScreenCTM();
        if (!matrix) return;

        const point = new DOMPoint(e.clientX, e.clientY)
            .matrixTransform(matrix.inverse());

        pupils.forEach(pupil => {
            const x = point.x - Number(pupil.getAttribute("cx"));
            const y = point.y - Number(pupil.getAttribute("cy"));

            const angle = Math.atan2(y, x);

            pupil.style.transform = `translate(
                ${Math.cos(angle) * 4}px,
                ${Math.sin(angle) * 6}px
            )`;
        });
    });

    setInterval(() => {
        if (!cat.getClientRects().length) return;

        cat.querySelectorAll("ellipse, .cat-pupil")
            .forEach(eye => {
                eye.animate([
                    { scale: "1 1" },
                    { scale: "1 0.05" },
                    { scale: "1 1" }
                ], {
                    duration: 220
                });
            });
    }, 3500);
})();
;(() => {
    const main = document.querySelector("#main-portfolio");
    const hero = document.querySelector(".portfolio-hero");
    const about = document.querySelector("#about");
    const work = document.querySelector("#work");

    function showWork(e) {
        e.preventDefault();

        hero.hidden = true;
        about.hidden = true;
        work.hidden = false;

        main.classList.add("about-active");

        document.querySelectorAll(".portfolio-nav a")
            .forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#work"
                );
            });

        window.scrollTo(0, 0);

        document.querySelectorAll(".work-card")
            .forEach((card, index) => {
                card.animate([
                    {
                        opacity: 0,
                        transform: "translateY(70px) rotateX(35deg) scale(.8)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0) rotateX(0) scale(1)"
                    }
                ], {
                    duration: 850,
                    delay: index * 100,
                    easing: "cubic-bezier(.16,1,.3,1)",
                    fill: "backwards"
                });
            });
    }

    document.querySelectorAll('a[href="#work"]')
        .forEach(link => {
            link.addEventListener("click", showWork);
        });

    document.querySelectorAll(
        'a[href="#main-portfolio"], a[href="#about"]'
    ).forEach(link => {
        link.addEventListener("click", () => {
            work.hidden = true;
        });
    });
})();
document.querySelectorAll(".work-card").forEach(card => {

    card.addEventListener("pointermove", e => {
        const rect = card.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateX = (0.5 - y) * 25;
        const rotateY = (x - 0.5) * 25;

        card.style.transform = `
            perspective(700px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
            scale(1.06)
        `;
    });

    card.addEventListener("pointerleave", () => {
        card.style.transform = "";
    });

});
document.querySelectorAll(".work-card").forEach(card => {
    card.addEventListener("click", () => {

        const rect = card.getBoundingClientRect();
        const portal = card.cloneNode(true);

        Object.assign(portal.style, {
            position: "fixed",
            top: rect.top + "px",
            left: rect.left + "px",
            width: rect.width + "px",
            height: rect.height + "px",
            zIndex: "99999",
            margin: "0",
            pointerEvents: "none"
        });

        document.body.appendChild(portal);

        portal.animate([
            {
                transform: "scale(1)",
                opacity: 1
            },
            {
                transform: "scale(3)",
                filter: "brightness(2)",
                opacity: 1
            },
            {
                transform: "scale(15)",
                filter: "blur(20px)",
                opacity: 0
            }
        ], {
            duration: 1100,
            easing: "cubic-bezier(.7,0,.2,1)",
            fill: "forwards"
        }).onfinish = () => {
            portal.remove();
        };

    });
});
;(() => {
    const originalCat = document.querySelector(".interactive-cat");
    const contactInfo = document.querySelector(".contact-info");

    if (!originalCat || !contactInfo) return;

    const contactCat = originalCat.cloneNode(true);
    contactCat.classList.add("contact-cat");

    contactInfo.appendChild(contactCat);
})();
;(() => {
    const cat = document.querySelector(".contact-cat");
    if (!cat) return;

    const svg = cat.querySelector("svg");

    document.addEventListener("pointermove", e => {
        if (!cat.getClientRects().length) return;

        const matrix = svg.getScreenCTM();
        if (!matrix) return;

        const point = new DOMPoint(e.clientX, e.clientY)
            .matrixTransform(matrix.inverse());

        cat.querySelectorAll(".cat-pupil").forEach(pupil => {
            const x = point.x - Number(pupil.getAttribute("cx"));
            const y = point.y - Number(pupil.getAttribute("cy"));
            const angle = Math.atan2(y, x);

            pupil.style.transform = `translate(
                ${Math.cos(angle) * 4}px,
                ${Math.sin(angle) * 6}px
            )`;
        });
    });

    setInterval(() => {
        if (!cat.getClientRects().length) return;

        cat.querySelectorAll("ellipse, .cat-pupil")
            .forEach(eye => {
                eye.animate([
                    { scale: "1 1" },
                    { scale: "1 0.05" },
                    { scale: "1 1" }
                ], {
                    duration: 220
                });
            });
    }, 3500);
})();
;(() => {
    const main = document.querySelector("#main-portfolio");
    const hero = document.querySelector(".portfolio-hero");
    const about = document.querySelector("#about");
    const work = document.querySelector("#work");
    const contact = document.querySelector("#contact");

    document.querySelectorAll('a[href="#contact"]')
        .forEach(link => {
            link.addEventListener("click", e => {
                e.preventDefault();

                hero.hidden = true;
                about.hidden = true;
                work.hidden = true;
                contact.hidden = false;

                main.classList.add("about-active");

                document.querySelectorAll(".portfolio-nav a")
                    .forEach(a => {
                        a.classList.toggle(
                            "active",
                            a.getAttribute("href") === "#contact"
                        );
                    });

                window.scrollTo(0, 0);

                contact.animate([
                    {
                        opacity: 0,
                        transform: "translateY(40px)",
                        filter: "blur(15px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)",
                        filter: "blur(0)"
                    }
                ], {
                    duration: 900,
                    easing: "cubic-bezier(.16,1,.3,1)"
                });
            });
        });

    document.querySelectorAll(
        'a[href="#main-portfolio"], a[href="#about"], a[href="#work"]'
    ).forEach(link => {
        link.addEventListener("click", () => {
            contact.hidden = true;
        });
    });
})();

;(() => {
    const form = document.querySelector("#contact-form");
    const status = document.querySelector("#form-status");

    if (!form || !status) return;

    const button = form.querySelector("button[type='submit']");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        button.disabled = true;
        status.textContent = "Sending your message...";
        status.style.color = "#40dcff";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                status.textContent =
                    "Message sent successfully! Thank you ♡";

                status.style.color = "#caff35";

                form.reset();
const happyCat = document.querySelector(".contact-cat");

if (happyCat) {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement("span");
            heart.className = "cat-heart";
            heart.textContent = "♥";

            heart.style.setProperty(
                "--x",
                `${Math.random() * 160 - 80}px`
            );

            happyCat.appendChild(heart);

            setTimeout(() => heart.remove(), 1500);
        }, i * 100);
    }
}
                const cat = document.querySelector(".contact-cat");

                if (cat) {
                    cat.animate([
                        { transform: "translateY(0)" },
                        { transform: "translateY(-25px) rotate(-10deg)" },
                        { transform: "translateY(0)" },
                        { transform: "translateY(-15px) rotate(10deg)" },
                        { transform: "translateY(0)" }
                    ], {
                        duration: 900
                    });
                }

            } else {
                status.textContent = "Something went wrong. Try again.";
                status.style.color = "#ff39b8";
            }

        } catch (error) {
            status.textContent = "Connection error. Please try again.";
            status.style.color = "#ff39b8";

        } finally {
            button.disabled = false;
        }
    });
})();
;(() => {
    const footer = document.querySelector("#site-footer");
    const main = document.querySelector("#main-portfolio");

    if (!footer || !main) return;

    function updateFooter() {
        footer.hidden = main.hidden;
    }

    const observer = new MutationObserver(updateFooter);

    observer.observe(main, {
        attributes: true,
        attributeFilter: ["hidden"]
    });

    updateFooter();
})();
;(() => {
    document.querySelectorAll("#site-footer a[href^='#']")
        .forEach(link => {
            link.addEventListener("click", e => {
                const target = link.getAttribute("href");

                const navLink = document.querySelector(
                    `.portfolio-nav a[href="${target}"]`
                );

                if (navLink) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    navLink.click();

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });
                }
            }, true);
        });
})();
;(() => {
    const cards = [...document.querySelectorAll(".brand-card")];
    const title = document.getElementById("brand-title");
    const subtitle = document.getElementById("brand-subtitle");
    const prev = document.getElementById("brand-prev");
    const next = document.getElementById("brand-next");

    if (!cards.length) return;

    let current = 0;

    const titles = [
        ["BRAND", "identity"],
        ["BRAND", "identity"],
        ["BRAND", "identity"],
        ["TYPE", "exploration"],
        ["TYPE", "exploration"],
        ["EDITORIAL", "& print"]
    ];

    const colors = [
        "#caff35",
        "#ff39b8",
        "#40dcff",
        "#a78bfa",
        "#ff39b8",
        "#40dcff"
    ];

    function updateCards() {
        cards.forEach((card, i) => {
            const position =
                (i - current + cards.length) % cards.length;

            const rotation = [0, -12, 12, -8, 8, -4][position];
            const offset = [0, -65, 65, -35, 35, 0][position];

            card.style.zIndex = cards.length - position;

            card.style.transform = `
                translateX(${offset}px)
                translateZ(${-position * 45}px)
                rotate(${rotation}deg)
                scale(${1 - position * 0.025})
            `;

            card.style.opacity = position === 0 ? "1" : "0.65";
            card.style.borderColor = colors[position];
        });

        title.textContent = titles[current][0];
        subtitle.textContent = titles[current][1];

        prev.style.visibility = current === 0 ? "hidden" : "visible";
        next.style.visibility =
            current === cards.length - 1 ? "hidden" : "visible";
    }

    next.addEventListener("click", () => {
        if (current < cards.length - 1) {
            current++;
            updateCards();
        }
    });

    prev.addEventListener("click", () => {
        if (current > 0) {
            current--;
            updateCards();
        }
    });

    updateCards();
})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const work = document.getElementById("work");
    const open = document.getElementById("open-brand-projects");
    const back = brand.querySelector(".back-projects");

    open.addEventListener("click", () => {
        work.hidden = true;
        brand.hidden = false;

        window.scrollTo(0, 0);

        brand.animate([
            { opacity: 0, transform: "translateY(40px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    back.addEventListener("click", (e) => {
        e.preventDefault();
        brand.hidden = true;
        work.hidden = false;
        window.scrollTo(0, 0);
    });

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            brand.hidden = true;
        });
    });
})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const work = document.getElementById("work");

    if (brand && work) {
        work.after(brand);
    }
})();
;(() => {
    const gallery = document.getElementById("fruvia-gallery");
    if (!gallery) return;

    const groups = [
        { title: "Visual identity", images: [42, 41, 40, 39, 38, 37, 36] },
        { title: "Color & typography", images: [35] },
        { title: "Brand patterns", images: [34, 33] },
        { title: "Stationery & applications", images: [32, 31, 30, 29, 28, 27] },
        { title: "A sweeter way", images: [26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14] },
        { title: "Social media", images: [13, 12, 11, 10, 9, 8] },
        { title: "Interactive campaign", images: [7, 6, 5, 4, 3] },
        { title: "Brand roll-up", images: [2, 1] }
    ];

    gallery.innerHTML = groups.map(group => `
        <section class="fruvia-group">
            <h2>${group.title}</h2>
            <div class="fruvia-grid">
                ${group.images.map(n => `
                    <img 
                        src="assets/1/FRUVIA${String(n).padStart(2, "0")}.png"
                        alt="Fruvia design ${n}"
                        loading="lazy"
                    >
                `).join("")}
            </div>
        </section>
    `).join("");
})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const fruvia = document.getElementById("fruvia-project");
    const view = document.getElementById("view-brand-project");

    if (!brand || !fruvia || !view) return;

    brand.after(fruvia);

    view.addEventListener("click", () => {
        const firstCard = brand.querySelectorAll(".brand-card")[0];

        if (firstCard.style.opacity !== "1") return;

        brand.hidden = true;
        fruvia.hidden = false;

        window.scrollTo(0, 0);

        fruvia.animate([
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    function backToBrand() {
        fruvia.hidden = true;
        brand.hidden = false;
        window.scrollTo(0, 0);
    }

    document.getElementById("back-to-brand")
        .addEventListener("click", backToBrand);

    document.getElementById("close-fruvia")
        .addEventListener("click", backToBrand);

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            fruvia.hidden = true;
        });
    });
})();
