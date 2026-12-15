(() => {

    // PAGE LOADER

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hide");
        }, 500);
    });


    // IMAGE FALLBACK

    document.querySelectorAll("img").forEach((img) => {

        img.addEventListener("error", () => {

            img.style.display = "none";

            const parent = img.parentElement;

            if (parent) {
                parent.classList.add("image-fallback");
            }

        }, { once: true });

    });


    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    menuToggle?.addEventListener("click", () => {

        const open = mainNav.classList.toggle("open");

        menuToggle.classList.toggle("open", open);

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

    });


    // CLOSE MENU AFTER CLICK

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            mainNav?.classList.remove("open");

            menuToggle?.classList.remove("open");

            menuToggle?.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    // SCROLL REVEAL ANIMATION

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    document.querySelectorAll(".reveal").forEach(el => {
        revealObserver.observe(el);
    });


    // ACTIVE NAVIGATION + SCROLL PROGRESS

    const sections = [
        ...document.querySelectorAll("main section[id]")
    ];

    const navLinks = [
        ...document.querySelectorAll(".nav-link")
    ];

    const progress = document.getElementById("scrollProgress");

    const toTop = document.getElementById("toTop");


    function onScroll() {

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (progress) {

            progress.style.width =
                `${scrollable > 0
                    ? (window.scrollY / scrollable) * 100
                    : 0}%`;

        }

        toTop?.classList.toggle(
            "show",
            window.scrollY > 550
        );


        let current = "home";

        sections.forEach(section => {

            if (window.scrollY >= section.offsetTop - 160) {

                current = section.id;

            }

        });


        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${current}`
            );

        });

    }


    window.addEventListener(
        "scroll",
        onScroll,
        { passive: true }
    );

    onScroll();


    // BACK TO TOP BUTTON

    toTop?.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // CURRENT YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ANIMATED COUNTERS

    const countObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const el = entry.target;

                const target = Number(
                    el.dataset.count || 0
                );

                const duration = 1300;

                const start = performance.now();


                function tick(now) {

                    const progress = Math.min(
                        (now - start) / duration,
                        1
                    );

                    const value = Math.round(
                        target *
                        (1 - Math.pow(1 - progress, 3))
                    );

                    el.textContent = value;

                    if (progress < 1) {

                        requestAnimationFrame(tick);

                    }

                }

                requestAnimationFrame(tick);

                countObserver.unobserve(el);

            });

        },
        {
            threshold: 0.7
        }
    );


    document.querySelectorAll("[data-count]").forEach(el => {
        countObserver.observe(el);
    });


    // CONTACT FORM

    const contactForm = document.getElementById("contactForm");

    contactForm?.addEventListener("submit", event => {

        event.preventDefault();

        const form = event.currentTarget;

        const data = new FormData(form);


        const subject = encodeURIComponent(
            `Malavika College enquiry: ${data.get("interest")}`
        );


        const body = encodeURIComponent(
            `Name: ${data.get("name")}\n` +
            `Email: ${data.get("email")}\n` +
            `Interest: ${data.get("interest")}\n\n` +
            `Message:\n${data.get("message")}`
        );


        window.location.href =
            `mailto:admissions@example.com?subject=${subject}&body=${body}`;


        const hint = document.getElementById("formHint");

        if (hint) {

            hint.textContent =
                "Your email application should open with the enquiry details. Replace the demo email before publishing.";

        }

    });

})();