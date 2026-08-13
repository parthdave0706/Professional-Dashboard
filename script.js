/* =========================================================
   PARTH DAVE — INTERACTIONS
========================================================= */


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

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


revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* =========================================================
   CUSTOM CURSOR
========================================================= */

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (cursorDot && cursorRing && window.innerWidth > 900) {

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    document.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

    });


    function animateCursor() {

        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();


    const interactiveElements = document.querySelectorAll(
        "a, button, .work-item, .approach-card"
    );


    interactiveElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {
            cursorRing.classList.add("active");
        });

        element.addEventListener("mouseleave", () => {
            cursorRing.classList.remove("active");
        });

    });

}


/* =========================================================
   HEADER SHADOW ON SCROLL
========================================================= */

const header = document.querySelector(".site-header");

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 30) {

            header.style.boxShadow =
                "0 8px 30px rgba(0,0,0,.04)";

        } else {

            header.style.boxShadow = "none";

        }

    },
    {
        passive: true
    }
);


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuButton = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("mobile-open");

        menuButton.classList.toggle("active");

    });


    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("mobile-open");

            menuButton.classList.remove("active");

        });

    });

}


/* =========================================================
   SMOOTH ANCHOR OFFSET
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const headerHeight = header
            ? header.offsetHeight
            : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =========================================================
   YEAR
========================================================= */

const footerYear = document.querySelector(".site-footer div");

if (footerYear) {

    footerYear.innerHTML =
        `© ${new Date().getFullYear()} Parth Dave`;

}


/* =========================================================
   MOBILE NAV CSS INJECTION
========================================================= */

const mobileStyles = document.createElement("style");

mobileStyles.textContent = `

@media (max-width: 800px) {

    .nav-links.mobile-open {

        display: flex;

        position: fixed;

        top: 73px;
        left: 0;
        width: 100%;

        background: rgba(244,243,239,.98);

        border-bottom: 1px solid #d7d5cf;

        padding: 30px 22px;

        flex-direction: column;

        gap: 25px;

        margin: 0;

    }

    .nav-links.mobile-open a {

        font-size: 18px;

    }

    .mobile-menu-btn.active span:first-child {

        transform: translateY(3px) rotate(45deg);

    }

    .mobile-menu-btn.active span:last-child {

        transform: translateY(-4px) rotate(-45deg);

    }

}

`;

document.head.appendChild(mobileStyles);
