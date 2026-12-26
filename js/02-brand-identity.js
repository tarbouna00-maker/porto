/* PORTO — js/02-brand-identity.js */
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
                <img decoding="async"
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

                            <img decoding="async"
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
                    <img decoding="async" src="assets/3/istanboul${String(n).padStart(2,"0")}.png"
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

        <img decoding="async" loading="lazy" src="assets/3/istanboul12.png"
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
                    <img decoding="async" loading="lazy" src="${imagePath(item.sketch)}"
                         alt="${item.title} sketch">
                    <figcaption>Original hand-drawn sketch</figcaption>
                </figure>

                <figure class="fruvia-item">
                    <img decoding="async" loading="lazy" src="${imagePath(item.final)}"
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
      <img decoding="async" src="assets/5/logo design${String(n).padStart(2, "0")}.png"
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
            <img decoding="async" src="assets/5/logo design${String(n).padStart(2, "0")}.png"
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
