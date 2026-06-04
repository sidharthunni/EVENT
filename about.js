/* ==================================
   SAFE ABOUT.JS
================================== */

window.addEventListener("DOMContentLoaded", () => {

    /* =========================
       LOADER
    ========================= */

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.transition = "0.8s";

            setTimeout(() => {
                loader.style.display = "none";
            }, 800);

        }, 1500);

    }

    /* =========================
       CUSTOM CURSOR
    ========================= */

    const cursor = document.querySelector(".cursor");
    const cursorDot = document.querySelector(".cursor-dot");

    if (cursor && cursorDot) {

        document.addEventListener("mousemove", (e) => {

            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";

            cursorDot.style.left = e.clientX + "px";
            cursorDot.style.top = e.clientY + "px";

        });

    }

    /* =========================
       TYPEWRITER
    ========================= */

    const title = document.getElementById("typewriter");

    if (title) {

        const text = title.textContent;

        title.textContent = "";

        let index = 0;

        function type() {

            if (index < text.length) {

                title.textContent += text.charAt(index);

                index++;

                setTimeout(type, 70);

            }

        }

        setTimeout(type, 1800);

    }

    /* =========================
       SCROLL REVEAL
    ========================= */

    const reveals = document.querySelectorAll(".reveal");

    function reveal() {

        reveals.forEach(item => {

            const top =
                item.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                item.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", reveal);

    reveal();

    /* =========================
       COUNTERS
    ========================= */

    const counters =
        document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target =
            Number(counter.dataset.target);

        let count = 0;

        const speed =
            Math.max(1, target / 100);

        function update() {

            if (count < target) {

                count += speed;

                counter.innerText =
                    Math.floor(count);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target;

            }

        }

        update();

    });

    /* =========================
       TOOLTIPS
    ========================= */

    const tooltip =
        document.getElementById("tooltip");

    if (tooltip) {

        document
        .querySelectorAll("nav a")
        .forEach(link => {

            link.addEventListener("mousemove", e => {

                tooltip.innerText =
                    link.dataset.msg || "";

                tooltip.style.opacity = "1";

                tooltip.style.left =
                    e.pageX + 15 + "px";

                tooltip.style.top =
                    e.pageY + 15 + "px";

            });

            link.addEventListener("mouseleave", () => {

                tooltip.style.opacity = "0";

            });

        });

    }

    /* =========================
       RIPPLE EFFECT
    ========================= */

    document
    .querySelectorAll(".ripple-btn")
    .forEach(button => {

        button.addEventListener("click", function(e){

            const circle =
                document.createElement("span");

            const diameter =
                Math.max(
                    this.clientWidth,
                    this.clientHeight
                );

            circle.style.width =
                diameter + "px";

            circle.style.height =
                diameter + "px";

            circle.classList.add("ripple");

            circle.style.left =
                e.offsetX - diameter/2 + "px";

            circle.style.top =
                e.offsetY - diameter/2 + "px";

            this.appendChild(circle);

            setTimeout(() => {

                circle.remove();

            }, 600);

        });

    });

    /* =========================
       IMAGE TILT
    ========================= */

    const card =
        document.querySelector(".tilt-card");

    if (card) {

        card.addEventListener("mousemove", e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateX =
                (rect.height/2 - y) / 15;

            const rotateY =
                (x - rect.width/2) / 15;

            card.style.transform =
                `rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "rotateX(0deg) rotateY(0deg)";

        });

    }

    /* =========================
       PARALLAX
    ========================= */

    const parallax =
        document.querySelector(".parallax-text");

    if (parallax) {

        document.addEventListener("mousemove", e => {

            const x =
                (window.innerWidth/2 - e.pageX)/40;

            const y =
                (window.innerHeight/2 - e.pageY)/40;

            parallax.style.transform =
                `translate(${x}px,${y}px)`;

        });

    }

});