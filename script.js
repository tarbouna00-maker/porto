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

  document.addEventListener("pointermove", e => {

    const x = (e.clientX / innerWidth - 0.5) * 60;
    const y = (e.clientY / innerHeight - 0.5) * 60;

    sculpture.style.rotate = `y ${x}deg`;
    sculpture.style.translate = `${x}px ${y}px`;

});

document.addEventListener("pointerleave", () => {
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
document.querySelector('.portfolio-nav a[href="#work"]')?.classList.remove("active");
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
    const lettering = document.getElementById("lettering-project");
    footer.hidden = main.hidden && !(lettering && !lettering.hidden);
}
    const observer = new MutationObserver(updateFooter);

    observer.observe(main, {
        attributes: true,
        attributeFilter: ["hidden"]
    });
const lettering = document.getElementById("lettering-project");

if (lettering) {
    observer.observe(lettering, {
        attributes: true,
        attributeFilter: ["hidden"]
    });
}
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
        {
            title: "Visual identity",
            description: "A custom F monogram, fruit-inspired leaf details and a soft, refreshing visual language.",
            rows: [
                [[42, "Primary logo"], [41, "Brand mark"]],
                [[40, "Logo exploration"], [39, "Monochrome logo variations"]],
                [[38, "Secondary horizontal lockup"], [37, "Stacked lockup"], [36, "Clear space"]]
            ]
        },
        {
            title: "Color & typography",
            description: "Pastel pink and mint balance sweetness with a natural, fresh feel.",
            palette: true,
            rows: [
                [[35, "Typography system"], ["fonts", ""]]
            ]
        },
        {
            title: "Brand patterns",
            description: "Two leaf-based patterns extend the identity across applications.",
            rows: [
                [[34, "Pattern 01 · Dense leaf texture"], [33, "Pattern 02 · Botanical repetition"]]
            ]
        },
        {
            title: "Stationery & applications",
            description: "A coordinated set of branded print materials, from business essentials to promotional items.",
            rows: [
                [[32, "Business cards"], [31, "Letterhead"]],
                [[30, "DL envelope"], [29, "Folder"]],
                [[28, "Calendar and promotional applications"], [27, "Folder dieline"]]
            ]
        },
        {
            title: "A sweeter way",
            description: "The campaign turns fruit and candy into characters in a colorful amusement-park world.",
            rows: [
                [[26, "Leaf hammock"], [25, "Fruit balloon"], [24, "Strawberry swing"]],
                [[23, "Orange playground"], [22, "Pineapple slide"], [21, "Kiwi swing"], [20, "Berry slide"]],
                [[19, "Outdoor mockup"], [18, "Outdoor mockup"], [17, "Outdoor mockup"]],
                [[16, "Indoor mockup"], [15, "Indoor mockup"], [14, "Indoor mockup"]]
            ]
        },
        {
            title: "Social media",
            description: "The same playful world adapts into square-format digital posts and social placements.",
            rows: [
                [[13, "Orange trampoline"], [12, "Banana skateboard"], [11, "Fruit roller coaster"]],
                [[10, "Social mockup"], [9, "Social mockup"], [8, "Social mockup"]]
            ]
        },
        {
            title: "Interactive campaign",
            description: "Scan the QR poster, jump through a fruit-themed game and unlock a gift reward.",
            rows: [
                [[7, "01 · Scan to play"], [6, "02 · Game concept"], [5, "03 · Reward screen"]],
                [[4, "Interactive outdoor poster"], [3, "Audience engagement concept"]]
            ]
        },
        {
            title: "Brand roll-up",
            description: "A compact overview of the identity for physical displays.",
            rows: [
                [[2, ""], [1, ""], ["ending", ""]]
            ]
        }
    ];

    const colors = [
        ["#D6789F", "Berry pink"],
        ["#FBD2DC", "Blush"],
        ["#F0F9F8", "Soft white"],
        ["#B3D8D4", "Light mint"],
        ["#74ADA4", "Sage mint"]
    ];

    function renderItem(item) {
        const [number, caption] = item;

        if (number === "fonts") {
            return `
                <div class="fruvia-fonts">
                    <h3>Easter Moment</h3>
                    <p>Display titles and expressive brand headlines</p>
                    <hr>
                    <h3>Myriad Pro</h3>
                    <p>Supporting text and everyday communication</p>
                </div>`;
        }

        if (number === "ending") {
            return `
                <div class="fruvia-end-card">
                    <h2>FRUVIA.</h2>
                    <p>Healthy Candy, Happy You</p>
                    <p>Brand identity and campaign</p>
                    <button class="fruvia-return">
                        ← Back to Brand Identity
                    </button>
                </div>`;
        }

        return `
            <figure class="fruvia-item">
                <img
                    src="assets/1/FRUVIA${String(number).padStart(2, "0")}.png"
                    alt="${caption || "Fruvia brand roll-up"}"
                    loading="lazy"
                >
                <figcaption>${caption}</figcaption>
            </figure>`;
    }

    gallery.innerHTML = groups.map((group, index) => `
        <section class="fruvia-group fruvia-group-${index + 1}">
            <h2>${group.title}</h2>
            <p class="fruvia-description">${group.description}</p>

            ${group.palette ? `
                <div class="fruvia-palette">
                    ${colors.map(([hex, name]) => `
                        <div class="palette-item">
                            <div style="background:${hex}">
                                ${hex}
                            </div>
                            <span>${name}</span>
                        </div>
                    `).join("")}
                </div>
            ` : ""}

            ${group.rows.map((row, rowIndex) => `
                <div class="fruvia-row row-${rowIndex + 1}"
                     style="--columns:${row.length}">
                    ${row.map(renderItem).join("")}
                </div>
            `).join("")}
        </section>
    `).join("");

    gallery.querySelector(".fruvia-return")
        .addEventListener("click", () => {
            document.getElementById("close-fruvia").click();
        });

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
;(() => {
    const items = document.querySelectorAll(
        "#fruvia-project .fruvia-item, " +
        "#fruvia-project .palette-item, " +
        "#fruvia-project .fruvia-fonts"
    );

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.animate([
                    {
                        opacity: 0,
                        transform: "translateY(40px) scale(.96)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0) scale(1)"
                    }
                ], {
                    duration: 850,
                    easing: "cubic-bezier(.16,1,.3,1)"
                });

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    items.forEach(item => observer.observe(item));
})();
;(() => {
    const gallery = document.getElementById("nefertari-gallery");
    if (!gallery) return;

    const groups = [
        {
            title: "The challenge",
            description: "The original visual identity was perceived as dated in the project's initial audience research.",
            rows: [
                [[15, "Original logo"], [14, "Existing product branding"], [13, "Existing promotional design"]]
            ]
        },
        {
            title: "Design objective",
            description: "Refresh the logo and make the identity more relevant to younger audiences, while preserving its Egyptian essence.",
            rows: []
        },
        {
            title: "Target audience",
            description: "Men and women from middle to upper income groups interested in natural skin and body care.",
            rows: []
        },
        {
            title: "Initial research",
            description: "4 responses · Exploratory sample",
            stats: [
                ["75%", "Said the brand looked too classic to strongly attract younger customers."],
                ["75%", "Felt that the original logo was simple but needed updating."]
            ],
            rows: []
        },
        {
            title: "Design process",
            description: "The project moved from brand research and customer needs to developing a new logo.",
            process: true,
            rows: [
                [[12, "Visual direction · Warm neutrals, olive and gold"], [11, "Hand-drawn logo sketches"]]
            ]
        },
        {
            title: "Logo exploration",
            description: "Initial sketches and alternative concepts explored different forms of Egyptian-inspired symbolism.",
            rows: [
                [[10, "Early monogram concept"], [9, "AI-assisted exploration · Profile"], [8, "AI-assisted exploration · Lotus"]]
            ]
        },
        {
            title: "Before & after",
            description: "The selected mark uses a fine gold line illustration of a face with botanical details.",
            rows: [
                [[7, "Before · Original brand identity"], [6, "After · Selected logo redesign"]]
            ]
        },
        {
            title: "Creative direction",
            description: "The new direction combines organic illustration, restrained lettering and a gold accent for a softer, more refined identity.",
            rows: []
        },
        {
            title: "Brand applications",
            description: "Product mockups show how the redesigned mark carries across the skin and body care range.",
            rows: [
                [[5, "Product range · Packaging mockup"], [4, "Natural product styling"]],
                [[3, "E-commerce application concept"]]
            ]
        },
        {
            title: "Feedback & results",
            description: "A follow-up survey assessed the new logo's first impression and ease of recognition.",
            stats: [
                ["90.9%", "Selected all three impressions: luxurious, natural and modern. · 11 responses"],
                ["100%", "Found the new logo easy to read and recognize at first glance. · 11 responses"]
            ],
            rows: [
                [[2, "First impression · Survey"], [1, "Readability · Survey"]]
            ]
        }
    ];

    gallery.innerHTML = groups.map(group => `
        <section class="fruvia-group nefertari-group ${group.title === "Creative direction" ? "creative-direction" : ""}">

            <h2>${group.title}</h2>

            <p class="fruvia-description">
                ${group.description}
            </p>

            ${group.stats ? `
                <div class="nefertari-stats">
                    ${group.stats.map(([value, text]) => `
                        <div class="nefertari-stat">
                            <strong>${value}</strong>
                            <p>${text}</p>
                        </div>
                    `).join("")}
                </div>
            ` : ""}

            ${group.process ? `
                <div class="nefertari-process">
                    <div><b>Research</b><p>Egyptian brand</p></div>
                    <div><b>Empathize</b><p>Customer needs</p></div>
                    <div><b>Define</b><p>Outdated identity</p></div>
                    <div><b>Ideate</b><p>New logo</p></div>
                </div>
            ` : ""}

            ${group.rows.map(row => `
                <div class="fruvia-row"
                     style="--columns:${row.length}">

                    ${row.map(([number, caption]) => `
                        <figure class="fruvia-item">

                            <img
                                src="assets/2/nafertari${String(number).padStart(2, "0")}.png"
                                alt="${caption}"
                                loading="lazy"
                            >

                            <figcaption>${caption}</figcaption>

                        </figure>
                    `).join("")}

                </div>
            `).join("")}

        </section>
    `).join("") + `
        <p class="fruvia-description">
            The small follow-up sample suggests a positive response
            to the redesign. These findings are exploratory, not a
            measure of commercial performance or market-wide
            consumer behavior.
        </p>
    `;

})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const project = document.getElementById("nefertari-project");
    const view = document.getElementById("view-brand-project");

    if (!brand || !project || !view) return;

    document.getElementById("fruvia-project").after(project);

    view.addEventListener("click", () => {
        const card = brand.querySelectorAll(".brand-card")[1];

        if (card.style.opacity !== "1") return;

        brand.hidden = true;
        project.hidden = false;

        window.scrollTo(0, 0);

        project.animate([
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    function goBack() {
        project.hidden = true;
        brand.hidden = false;
        window.scrollTo(0, 0);
    }

    document.getElementById("back-nefertari")
        .addEventListener("click", goBack);

    document.getElementById("nefertari-return")
        .addEventListener("click", goBack);

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            project.hidden = true;
        });
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.animate([
                    {
                        opacity: 0,
                        transform: "translateY(40px) scale(.96)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0) scale(1)"
                    }
                ], {
                    duration: 850,
                    easing: "cubic-bezier(.16,1,.3,1)"
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    project.querySelectorAll(
        ".fruvia-item, .nefertari-stat, .nefertari-process > div"
    ).forEach(item => observer.observe(item));

})();
;(() => {
    const gallery = document.getElementById("istanbul-gallery");
    if (!gallery) return;

    const row = (items) => `
        <div class="fruvia-row" style="--columns:${items.length}">
            ${items.map(([n, caption]) => `
                <figure class="fruvia-item">
                    <img src="assets/3/istanboul${String(n).padStart(2,"0")}.png"
                         alt="${caption}" loading="lazy">
                    <figcaption>${caption}</figcaption>
                </figure>
            `).join("")}
        </div>
    `;

    const section = (title, description, content) => `
        <section class="fruvia-group istanbul-group">
            <h2>${title}</h2>
            <p class="fruvia-description">${description}</p>
            ${content}
        </section>
    `;

    const palette = (colors) => `
        <div class="istanbul-palette">
            ${colors.map(([hex, name]) => `
                <div>
                    <div class="istanbul-swatch"
                         style="background:${hex};color:${hex === '#D2232A' ? '#fff' : '#15151d'}">
                        ${hex}
                    </div>
                    <p>${name}</p>
                </div>
            `).join("")}
        </div>
    `;

    gallery.innerHTML =

    section(
        "Architectural inspiration",
        "The museum’s facade, stacked volumes and spacious galleries informed the design direction.",
        row([
            [46,"Waterfront architecture"],
            [45,"Facade and structural lines"],
            [44,"Gallery interior"]
        ])
    ) +

    section(
        "Logo development",
        "The design explores the museum’s initials and architectural silhouette before selecting a building-inspired mark.",

        row([
            [43,"Original museum logo · reference"],
            [42,"Selected logo · architectural mark"]
        ]) +

        `<h3>Early directions</h3>` +

        row([
            [41,"Building silhouette"],
            [40,"Initials"],
            [39,"Linear monogram"],
            [38,"Abstract monogram"]
        ]) +

        `<h3>Architectural refinement</h3>` +

        row([
            [37,"Exploration A"],
            [36,"Exploration B"],
            [35,"Exploration C"],
            [34,"Final direction"]
        ]) +

        `<div class="istanbul-variations">
            ${row([[33,"Logo system"]])}

            <div class="istanbul-info">
                <h3>Logo variations</h3>
                <p>Positive, reversed and grayscale applications adapt the mark to different printed and digital formats.</p>
            </div>
        </div>`
    ) +

    section(
        "Visual direction",
        "The print materials use a cool architectural palette; the editorial catalog adds a vivid museum-red accent.",

        `<div class="istanbul-palettes">
            <div>
                <h3>Print identity</h3>
                ${palette([
                    ["#FFFFFF","White"],
                    ["#5A7EBF","Blue"],
                    ["#C2C0BC","Concrete gray"]
                ])}
            </div>

            <div>
                <h3>Catalog palette</h3>
                ${palette([
                    ["#D2232A","Museum red"],
                    ["#FFFFFF","White"],
                    ["#5A7EBF","Blue"]
                ])}
            </div>
        </div>` +

        row([
            [32,"Movie font · print direction"],
            [31,"Berlin Sans FB · supporting type"]
        ]) +

        row([
            [30,"Geometric pattern reference"],
            [29,"Concrete texture"],
            [28,"Light rectangular photo direction"]
        ])
    ) +

    section(
        "Flyer design",
        "A structured grid combines museum photography with the architectural logo and blue graphic elements.",

        row([
            [27,"Final flyer · front"],
            [26,"Final flyer · back"]
        ]) +

        row([
            [25,"Front grid"],
            [24,"Back grid"],
            [23,"Printed front"],
            [22,"Printed back"]
        ])
    ) +

    section(
        "Gate-fold brochure",
        "Folded panels open into an editorial museum guide, showing architecture, information and gallery imagery.",

        row([
            [21,"Panel layout"],
            [20,"Closed side · grid"],
            [19,"Open spread · grid"]
        ]) +

        row([
            [18,"Closed brochure · front"],
            [17,"Closed brochure · back"]
        ]) +

        row([
            [16,"Full open gate-fold spread"]
        ]) +

        row([
            [15,"Printed · closed"],
            [14,"Printed · opening"],
            [13,"Printed · open"]
        ])
    ) +

    section(
        "Interactive catalog",
        "The digital publication guides visitors through the museum, collection, photography, exhibitions and visit planning.",

        row([
            [12,"Catalog cover"],
            [11,"Back cover"]
        ]) +

        `<h3>Editorial spreads</h3>` +

        row([
            [10,"Contents"],
            [9,"About Istanbul Modern"]
        ]) +

        row([
            [8,"Architecture and site"],
            [7,"Collection"]
        ]) +

        row([
            [6,"Photography"],
            [5,"Exhibition overview and media slot"]
        ]) +

        row([
            [4,"Ali Kazma: Landscapes of the Mind"],
            [3,"Floating Islands"]
        ]) +

        row([
            [2,"Renzo Piano: Genius Loci"],
            [1,"Organize your visit and contact"]
        ])
    ) +

    section(
        "Digital experience",
        "The source catalog includes an interactive HTML version, with navigation and embedded media.",

        `<div class="catalog-reveal">

    <button type="button" class="catalog-cover"
        onclick="this.hidden=true;
        const panel=this.nextElementSibling;
        panel.hidden=false;
        panel.querySelector('iframe').src='assets/CATALOG/index.html';
        panel.animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:800,easing:'ease-out'});">

        <img src="assets/3/istanboul12.png"
             alt="Istanbul Modern Catalog">

        <div class="catalog-overlay">
            <span>INTERACTIVE EXPERIENCE</span>
            <h2>Discover. Feel. Imagine.</h2>
            <p>Explore the interactive catalog</p>
            <span class="catalog-cta">
                Click to Explore ↗
            </span>
        </div>
    </button>

    <div class="catalog-content" hidden>
        <button type="button" class="catalog-close"
            onclick="this.parentElement.hidden=true;
            this.parentElement.previousElementSibling.hidden=false;
            this.parentElement.querySelector('iframe').removeAttribute('src');">
            ✕ Close Catalog
        </button>

        <iframe
            title="Istanbul Modern Catalog"
            allowfullscreen>
        </iframe>
    </div>

</div>

<div class="istanbul-digital">
            <h3>Discover. Feel. Imagine.</h3>

            <p>
                A unified museum experience across identity,
                print and editorial design.<br>
                Explore the complete publication through
                the interactive catalog.
            </p>

            <div class="istanbul-actions">
                <button id="open-istanbul-catalog" disabled>
                    Open interactive catalog
                </button>

                <button id="istanbul-return" class="fruvia-return">
                    ← Back to Brand Identity
                </button>
            </div>
        </div>`
    );

})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const project = document.getElementById("istanbul-project");
    const view = document.getElementById("view-brand-project");

    if (!brand || !project || !view) return;

    document.getElementById("nefertari-project").after(project);

    view.addEventListener("click", () => {
        const card = brand.querySelectorAll(".brand-card")[2];

        if (card.style.opacity !== "1") return;

        brand.hidden = true;
        project.hidden = false;

        window.scrollTo(0, 0);

        project.animate([
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    function goBack() {
        project.hidden = true;
        brand.hidden = false;
        window.scrollTo(0, 0);
    }

    document.getElementById("back-istanbul")
        .addEventListener("click", goBack);

    document.getElementById("istanbul-return")
        .addEventListener("click", goBack);

    document.querySelectorAll(".portfolio-nav a")
        .forEach(link => {
            link.addEventListener("click", () => {
                project.hidden = true;
            });
        });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                entry.target.animate([
                    {
                        opacity: 0,
                        transform: "translateY(40px) scale(.96)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0) scale(1)"
                    }
                ], {
                    duration: 850,
                    easing: "cubic-bezier(.16,1,.3,1)"
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .15 });

    project.querySelectorAll(`
        .fruvia-item,
        .istanbul-swatch,
        .istanbul-info,
        .istanbul-digital
    `).forEach(item => observer.observe(item));

})();
;(() => {
    const project = document.getElementById("lettering-project");
    const gallery = document.getElementById("lettering-gallery");
    const brand = document.getElementById("brand-projects");
    const view = document.getElementById("view-brand-project");

    if (!project || !gallery || !brand || !view) return;

    const studies = [
        {
            title: "Freedom",
            category: "WINGS & OPEN SPACE",
            color: "#ed65b5",
            description: "Wing shapes extend from the tightly stacked letters, suggesting flight and release.",
            sketch: 10,
            final: 9
        },
        {
            title: "Magic",
            category: "PLAYFUL SYMBOLISM",
            color: "#c6ff40",
            description: "A purple wizard hat and a yellow star turn the letters into a playful visual spell.",
            sketch: 8,
            final: 7
        },
        {
            title: "Space",
            category: "MOVEMENT & EXPLORATION",
            color: "#65dfff",
            description: "A rocket is integrated into futuristic lettering to evoke travel beyond Earth.",
            sketch: 6,
            final: 5
        },
        {
            title: "Nile River",
            category: "CULTURAL SYMBOLISM",
            color: "#a59aff",
            description: "Eye-of-Horus motifs and blue geometric lettering connect the Nile with Egyptian heritage.",
            sketch: 4,
            final: 3
        },
        {
            title: "Motherhood",
            category: "CARE & CONNECTION",
            color: "#ed65b5",
            description: "Mother-and-child illustrations replace rounded parts of the lettering to visualize care.",
            sketch: 2,
            final: 1
        }
    ];

    const imagePath = number =>
        `assets/4/conceptual lettering${String(number).padStart(2, "0")}.png`;

    gallery.innerHTML = studies.map(item => `
        <section class="lettering-study">

            <div class="lettering-heading">
                <div>
                    <span style="color:${item.color}">
                        ${item.category}
                    </span>
                    <h2>${item.title}</h2>
                </div>
                <p>${item.description}</p>
            </div>

            <div class="fruvia-row" style="--columns:2">

                <figure class="fruvia-item">
                    <img src="${imagePath(item.sketch)}"
                         alt="${item.title} sketch">
                    <figcaption>Original hand-drawn sketch</figcaption>
                </figure>

                <figure class="fruvia-item">
                    <img src="${imagePath(item.final)}"
                         alt="${item.title} final design">
                    <figcaption>Final digital design</figcaption>
                </figure>

            </div>

        </section>
    `).join("");

    view.addEventListener("click", () => {
        const card = brand.querySelectorAll(".brand-card")[3];

        if (!card || card.style.opacity !== "1") return;

        brand.hidden = true;
        project.hidden = false;
        window.scrollTo(0, 0);

        project.animate([
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    function goBack() {
        project.hidden = true;
        brand.hidden = false;
        window.scrollTo(0, 0);
    }

    document.getElementById("back-lettering")
        .addEventListener("click", goBack);

    document.getElementById("lettering-return")
        .addEventListener("click", goBack);

    document.querySelectorAll(".portfolio-nav a")
        .forEach(link => link.addEventListener("click", () => {
            project.hidden = true;
        }));

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.animate([
                { opacity: 0, transform: "translateY(40px) scale(.96)" },
                { opacity: 1, transform: "translateY(0) scale(1)" }
            ], {
                duration: 850,
                easing: "cubic-bezier(.16,1,.3,1)"
            });

            observer.unobserve(entry.target);
        });
    }, { threshold: .15 });

    project.querySelectorAll(".fruvia-item")
        .forEach(item => observer.observe(item));
})();
;(() => {
  const gallery = document.getElementById("logo-design-gallery");
  if (!gallery) return;

  const image = (n, caption) => `
    <figure>
      <img src="assets/5/logo design${String(n).padStart(2, "0")}.png"
           alt="${caption}" loading="lazy">
      <figcaption>${caption}</figcaption>
    </figure>
  `;

  const row = (title, description, numbers) => `
    <div class="logo-study">
      <h3>${title}</h3>
      <p>${description}</p>
      <div class="logo-grid">
        ${image(numbers[0], "Color version")}
        ${image(numbers[1], "Grayscale version")}
        ${image(numbers[2], "Black & white version")}
      </div>
    </div>
  `;

  gallery.innerHTML = `
    <section class="logo-study">
      <h2>Personal identity</h2>
      <p>Arabic Kufi lettering transforms my name into compact, geometrically structured marks.</p>

      <div class="logo-grid two">
        ${image(25, "Original hand-drawn geometric explorations")}

        <div class="logo-info">
          <h3>Kufi construction</h3>
          <p>The squared letterforms use straight strokes, shared edges and deliberate negative space.</p>
          <h4>Primary color</h4>
          <div class="logo-swatch" style="background:#A00D0D"></div>
          <span>#A00D0D</span>
        </div>
      </div>
    </section>

    ${row(
      "Compact square composition",
      "A compact arrangement emphasizing structure and visual unity.",
      [24, 23, 22]
    )}

    ${row(
      "Vertical composition",
      "A tall arrangement creates a narrow, rhythmic mark.",
      [21, 20, 19]
    )}

    ${row(
      "Asymmetric composition",
      "The letterforms shift across the grid, creating a dynamic silhouette.",
      [18, 17, 16]
    )}

    <section class="logo-study">
      <h2>Gucci — concept redesign</h2>
      <p>Independent academic exploration of luxury-fashion logo types; not an official Gucci identity.</p>

      <div class="logo-grid two">
        ${image(14, "Crown and G-form sketches")}
        ${image(15, "Wordmark and monogram sketches")}
      </div>

      <div class="logo-info" style="margin-top:20px">
        <h3>Visual direction</h3>
        <p>Crown motifs suggest prestige, while abstract initials explore recognition through shape.</p>
        <div class="logo-swatch" style="background:#070D40"></div>
        <span>#070D40</span>
      </div>
    </section>

    ${row(
      "Crown + wordmark",
      "The ornamental crown is paired with the brand name to form a combination mark.",
      [13, 12, 11]
    )}

    ${row(
      "Crown + initial",
      "A crown sits above a simplified G, merging the initial with a prestige symbol.",
      [10, 9, 8]
    )}

    ${row(
      "Typographic wordmark",
      "The brand name is interpreted through nested and overlapping letterforms.",
      [7, 6, 5]
    )}

    ${row(
      "Interlocking lettermark",
      "Two mirrored G-inspired forms create a continuous, compact monogram.",
      [4, 3, 2]
    )}

    <section class="logo-study">
      <h2>Concept presentation</h2>
    </section>
  `;
})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const project = document.getElementById("logo-design-project");
    const view = document.getElementById("view-brand-project");
    const footer = document.getElementById("site-footer");

    if (!brand || !project || !view) return;

    brand.after(project);

    view.addEventListener("click", () => {
        const fifthCard = brand.querySelectorAll(".brand-card")[4];

        if (!fifthCard || fifthCard.style.opacity !== "1") return;

        brand.hidden = true;
        project.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);

        project.animate([
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    function backToBrand() {
        project.hidden = true;
        brand.hidden = false;
        window.scrollTo(0, 0);
    }

    project.querySelectorAll(
        "#back-logo-design, #close-logo-design, .logo-design-return, .fruvia-return, .project-ending button"
    ).forEach(button => {
        button.addEventListener("click", backToBrand);
    });

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            project.hidden = true;
        });
    });
})();
;(() => {
    const gallery = document.getElementById("logo-design-gallery");
    if (!gallery) return;

    const image = (n, caption) => `
        <figure>
            <img src="assets/5/logo design${String(n).padStart(2, "0")}.png"
                 alt="${caption}" loading="lazy">
            <figcaption>${caption}</figcaption>
        </figure>
    `;

    const row = (title, description, numbers) => `
        <div class="logo-study">
            <h3>${title}</h3>
            <p>${description}</p>

            <div class="logo-grid">
                ${image(numbers[0], "Color version")}
                ${image(numbers[1], "Grayscale version")}
                ${image(numbers[2], "Black & white version")}
            </div>
        </div>
    `;

    gallery.innerHTML = `

        <section class="logo-study">
            <h2>Personal identity</h2>

            <p>Arabic Kufi lettering transforms my name into compact, geometrically structured marks.</p>

            <div class="logo-grid two kufi-grid">

                ${image(25, "Original hand-drawn geometric explorations")}

                <div class="logo-info">
                    <h3>Kufi construction</h3>

                    <p>
                        The squared letterforms use straight strokes,
                        shared edges and deliberate negative space.
                        Three configurations explore different balances
                        of width, height and density.
                    </p>

                    <h4>Primary color</h4>

                    <div class="logo-swatch"
                         style="background:#A00D0D"></div>

                    <span>#A00D0D</span>
                </div>

            </div>
        </section>

        ${row(
            "Compact square composition",
            "A compact arrangement aligns the letters around a square silhouette.<br>Consistent horizontal strokes emphasize structure and visual unity.",
            [24, 23, 22]
        )}

        ${row(
            "Vertical composition",
            "A tall arrangement stacks the letterforms to create a narrow, rhythmic mark.<br>The contrast between vertical and horizontal strokes gives it a distinctive profile.",
            [21, 20, 19]
        )}

        ${row(
            "Asymmetric composition",
            "The letterforms shift across the grid, creating a stepped outline and negative space.<br>The geometry remains consistent while the overall silhouette becomes more dynamic.",
            [18, 17, 16]
        )}

        <section class="logo-study">

            <h2>Gucci — concept redesign</h2>

            <p>Independent academic exploration of luxury-fashion logo types; not an official Gucci identity.</p>

            <div class="logo-grid two">
                ${image(14, "Crown and G-form sketches")}
                ${image(15, "Wordmark and monogram sketches")}
            </div>

            <div class="logo-info logo-visual-direction">

                <div>
                    <h3>Visual direction</h3>

                    <p>
                        Crown motifs suggest prestige, while abstracted
                        initials explore recognition through shape.<br>
                        Deep navy is used as the primary color across
                        the four proposals.
                    </p>
                </div>

                <div>
                    <div class="logo-swatch"
                         style="background:#070D40"></div>

                    <span>#070D40</span>
                </div>

            </div>

        </section>

        ${row(
            "Crown + wordmark",
            "The ornamental crown is paired with the brand name to form a combination mark.<br>The symmetrical contour and small wordmark suggest a refined emblem.",
            [13, 12, 11]
        )}

        ${row(
            "Crown + initial",
            "A crown sits above a simplified G, merging the initial with a prestige symbol.<br>The bold silhouette creates a concise, easily recognizable composition.",
            [10, 9, 8]
        )}

        ${row(
            "Typographic wordmark",
            "The brand name is interpreted through nested and overlapping letterforms.<br>The compact composition makes the visual rhythm of the letters the main focus.",
            [7, 6, 5]
        )}

        ${row(
            "Interlocking lettermark",
            "Two mirrored G-inspired forms create a continuous, compact monogram.<br>The curves and repeated geometry give the mark a strong visual relationship.",
            [4, 3, 2]
        )}
    `;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.animate([
                {
                    opacity: 0,
                    transform: "translateY(40px) scale(.96)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0) scale(1)"
                }
            ], {
                duration: 850,
                easing: "cubic-bezier(.16,1,.3,1)"
            });

            observer.unobserve(entry.target);
        });
    }, { threshold: .15 });

    gallery.querySelectorAll("figure, .logo-info")
        .forEach(item => observer.observe(item));
})();
;(() => {
    const brand = document.getElementById("brand-projects");
    const project = document.getElementById("pubg-project");
    const view = document.getElementById("view-brand-project");
    const footer = document.getElementById("site-footer");

    if (!brand || !project || !view) return;

    brand.after(project);

    view.addEventListener("click", () => {
        const sixthCard = brand.querySelectorAll(".brand-card")[5];

        if (!sixthCard || sixthCard.style.opacity !== "1") return;

        brand.hidden = true;
        project.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);

        project.animate([
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], {
            duration: 800,
            easing: "ease-out"
        });
    });

    function backToBrand() {
        project.hidden = true;
        brand.hidden = false;
        window.scrollTo(0, 0);
    }

    project.querySelectorAll(
        "#back-pubg, #back-pubg-bottom"
    ).forEach(button => {
        button.addEventListener("click", backToBrand);
    });

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            project.hidden = true;
        });
    });
})();
;(() => {
    const card = document.getElementById("photography-card");
    const error = document.getElementById("error-page");
    const work = document.getElementById("work");
    const footer = document.getElementById("site-footer");

    if (!card || !error || !work) return;

    // Nounou
    const originalCat = document.querySelector(".interactive-cat svg");
    const catBox = document.getElementById("error-cat");

    if (originalCat && catBox) {
        const cat = originalCat.cloneNode(true);

        cat.querySelectorAll("[id]").forEach(el => {
            el.removeAttribute("id");
        });

        catBox.appendChild(cat);

        error.addEventListener("pointermove", e => {
            const rect = catBox.getBoundingClientRect();
            const x = (e.clientX - rect.left) / innerWidth;
            const y = (e.clientY - rect.top) / innerHeight;

            cat.style.translate = `${x * 8}px ${y * 8}px`;
        });
    }

    // Space particles
    const particles = error.querySelector(".error-particles");
    const colors = ["#caff35", "#ff39b8", "#52e8ff"];

    for (let i = 0; i < 30; i++) {
        const star = document.createElement("span");

        star.className = "error-particle";

        star.style.setProperty("--x", `${Math.random() * 100 - 50}vw`);
        star.style.setProperty("--y", `${Math.random() * 60 - 30}vh`);
        star.style.setProperty("--c", colors[i % 3]);
        star.style.setProperty("--delay", `${-Math.random() * 3}s`);

        particles.appendChild(star);
    }

    // Comic error sound
    function errorSound() {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;

        const ctx = new Audio();
        ctx.resume().catch(() => {});

        [400, 220, 100].forEach((frequency, i) => {
            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();
            const start = ctx.currentTime + i * 0.12;

            oscillator.type = "triangle";
            oscillator.frequency.setValueAtTime(frequency, start);
            oscillator.frequency.exponentialRampToValueAtTime(
                frequency / 2, start + 0.16
            );

            gain.gain.setValueAtTime(0.08, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);

            oscillator.connect(gain);
            gain.connect(ctx.destination);

            oscillator.start(start);
            oscillator.stop(start + 0.2);
        });

        setTimeout(() => ctx.close(), 1000);
    }

    // Open error page
    card.addEventListener("click", e => {
        e.preventDefault();
        e.stopImmediatePropagation();

        work.hidden = true;
        error.hidden = false;

        if (footer) footer.hidden = false;

        window.scrollTo(0, 0);
        errorSound();

        error.animate([
            { opacity: 0, transform: "scale(0.92)" },
            { opacity: 1, transform: "scale(1)" }
        ], {
            duration: 700,
            easing: "ease-out"
        });

    }, true);

    // Navigation
    document.getElementById("error-home").onclick = () => {
        error.hidden = true;
        document.querySelector('.portfolio-nav a[href="#main-portfolio"]')?.click();
    };

    document.getElementById("error-work").onclick = () => {
        error.hidden = true;
        document.querySelector('.portfolio-nav a[href="#work"]')?.click();
    };

    document.querySelectorAll(".portfolio-nav a").forEach(link => {
        link.addEventListener("click", () => {
            error.hidden = true;
        });
    });

})();
;(() => {
    const navbar = document.querySelector(".portfolio-nav");
    const originalCat = document.querySelector(".interactive-cat svg");

    if (!navbar || !originalCat) return;

    const cat = originalCat.cloneNode(true);
    const holder = document.createElement("div");

    holder.className = "navbar-cat";

    Object.assign(holder.style, {
        position: "absolute",
        left: "50%",
        bottom: "0",
        transform: "translateX(-50%)",
        width: "100px",
        pointerEvents: "none"
    });

    if (getComputedStyle(navbar).position === "static") {
        navbar.style.position = "relative";
    }

    cat.style.width = "100%";
    cat.style.display = "block";

    const pupils = cat.querySelectorAll(".cat-pupil");

    pupils.forEach(pupil => {
        pupil.setAttribute("class", "navbar-cat-pupil");
    });

    holder.appendChild(cat);
    navbar.appendChild(holder);

    document.addEventListener("pointermove", e => {
        const matrix = cat.getScreenCTM();
        if (!matrix) return;

        const point = new DOMPoint(e.clientX, e.clientY)
            .matrixTransform(matrix.inverse());

        pupils.forEach((pupil, i) => {
            const cx = i === 0 ? 57 : 103;
            const angle = Math.atan2(point.y - 67, point.x - cx);

            pupil.setAttribute("cx", cx + Math.cos(angle) * 3.5);
            pupil.setAttribute("cy", 67 + Math.sin(angle) * 5);
        });
    });
})();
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
/* BACKGROUND MUSIC */

document.addEventListener("click", function () {
    const music = document.getElementById("bgMusic");

    if (!music) return;

    music.volume = 0.5;
    music.play().catch(console.error);
}, { once: true, capture: true });


/* CLICK SOUND */

const clickAudio = new (
    window.AudioContext || window.webkitAudioContext
)();

document.addEventListener("click", (e) => {

    if (!e.target.closest("button, a, [role='button'], .btn")) return;

    clickAudio.resume();

    const sound = clickAudio.createOscillator();
    const volume = clickAudio.createGain();
    const now = clickAudio.currentTime;

    sound.type = "sine";

    sound.frequency.setValueAtTime(850, now);
    sound.frequency.exponentialRampToValueAtTime(250, now + 0.15);

    volume.gain.setValueAtTime(0.3, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    sound.connect(volume);
    volume.connect(clickAudio.destination);

    sound.start(now);
    sound.stop(now + 0.2);

}, true);
(() => {
    const music = document.getElementById("bgMusic");
    const toggle = document.getElementById("musicToggle");

    toggle.addEventListener("click", () => {
        music.muted = !music.muted;
        toggle.textContent = music.muted ? "🔇" : "🔊";
        toggle.setAttribute("aria-label",
            music.muted ? "Unmute music" : "Mute music");
    });
})();