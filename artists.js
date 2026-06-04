// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1500);
});

// ==========================
// CUSTOM CURSOR
// ==========================

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursorDot.style.left = e.clientX + "px";
    cursorDot.style.top = e.clientY + "px";
});

const hoverElements = document.querySelectorAll(
    "a, button, .card, .highlight-card"
);

hoverElements.forEach(el => {

    el.addEventListener("mouseenter", () => {

        cursor.style.transform =
            "translate(-50%,-50%) scale(1.8)";
    });

    el.addEventListener("mouseleave", () => {

        cursor.style.transform =
            "translate(-50%,-50%) scale(1)";
    });
});

// ==========================
// SCROLL REVEAL
// ==========================

const reveals = document.querySelectorAll(".reveal");

function revealElements() {

    reveals.forEach(item => {

        const top =
            item.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (top < windowHeight - 100) {

            item.classList.add("active");
        }
    });
}

window.addEventListener(
    "scroll",
    revealElements
);

revealElements();

// ==========================
// COUNTERS
// ==========================

const counters =
    document.querySelectorAll(".counter");

let counterStarted = false;

function runCounters() {

    if (counterStarted) return;

    const stats =
        document.querySelector(".stats");

    if (!stats) return;

    const top =
        stats.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target =
                +counter.getAttribute(
                    "data-target"
                );

            let count = 0;

            const speed = target / 100;

            const updateCounter = () => {

                count += speed;

                if (count < target) {

                    counter.innerText =
                        Math.floor(count);

                    requestAnimationFrame(
                        updateCounter
                    );

                } else {

                    counter.innerText =
                        target.toLocaleString();
                }
            };

            updateCounter();
        });
    }
}

window.addEventListener(
    "scroll",
    runCounters
);

runCounters();

// ==========================
// RIPPLE EFFECT
// ==========================

const buttons =
    document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener(
        "click",
        function (e) {

            const ripple =
                document.createElement("span");

            const rect =
                this.getBoundingClientRect();

            const size =
                Math.max(
                    rect.width,
                    rect.height
                );

            ripple.style.width =
                ripple.style.height =
                size + "px";

            ripple.style.left =
                e.clientX -
                rect.left -
                size / 2 +
                "px";

            ripple.style.top =
                e.clientY -
                rect.top -
                size / 2 +
                "px";

            ripple.style.position =
                "absolute";

            ripple.style.borderRadius =
                "50%";

            ripple.style.background =
                "rgba(255,255,255,.5)";

            ripple.style.transform =
                "scale(0)";

            ripple.style.animation =
                "ripple .6s linear";

            ripple.style.pointerEvents =
                "none";

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);
        }
    );
});

// ==========================
// RIPPLE STYLE
// ==========================

const style =
document.createElement("style");

style.innerHTML = `

button{
overflow:hidden;
position:relative;
}

@keyframes ripple{

to{

transform:scale(4);
opacity:0;
}

}
`;

document.head.appendChild(style);

// ==========================
// CARD 3D TILT EFFECT
// ==========================

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) / 25);

            const rotateY =
                ((centerX - x) / 25);

            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.04)`;
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";
        }
    );
});

// ==========================
// NAV TOOLTIPS
// ==========================

const tooltip =
document.createElement("div");

tooltip.className = "tooltip";

document.body.appendChild(tooltip);

const navLinks =
document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener(
        "mouseenter",
        () => {

            tooltip.innerText =
                link.dataset.msg;

            tooltip.style.opacity = 1;
        }
    );

    link.addEventListener(
        "mouseleave",
        () => {

            tooltip.style.opacity = 0;
        }
    );

    link.addEventListener(
        "mousemove",
        e => {

            tooltip.style.left =
                e.pageX + 15 + "px";

            tooltip.style.top =
                e.pageY + 15 + "px";
        }
    );
});

// ==========================
// FLOATING PARTICLES RANDOM
// ==========================

const particles =
document.querySelectorAll(
    ".particles span"
);

particles.forEach(particle => {

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.animationDelay =
        Math.random() * 10 + "s";

    particle.style.opacity =
        Math.random();
});

// ==========================
// CONFETTI BURST
// ==========================

const canvas =
document.getElementById(
    "confetti-canvas"
);

if(canvas){

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let confetti = [];

for(let i=0;i<120;i++){

    confetti.push({

        x:
        Math.random()*canvas.width,

        y:
        Math.random()*canvas.height
        - canvas.height,

        size:
        Math.random()*8+2,

        speed:
        Math.random()*3+1,

        color:
        `hsl(${Math.random()*360},
        100%,50%)`
    });
}

function animateConfetti(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    confetti.forEach(c => {

        ctx.fillStyle =
            c.color;

        ctx.fillRect(
            c.x,
            c.y,
            c.size,
            c.size
        );

        c.y += c.speed;

        if(
            c.y >
            canvas.height
        ){

            c.y = -10;
        }
    });

    requestAnimationFrame(
        animateConfetti
    );
}

animateConfetti();

window.addEventListener(
    "resize",
    () => {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;
    }
);

}

// ==========================
// PARALLAX EFFECT
// ==========================

document.addEventListener(
    "mousemove",
    e => {

        const x =
            (e.clientX /
            window.innerWidth
            - 0.5) * 20;

        const y =
            (e.clientY /
            window.innerHeight
            - 0.5) * 20;

        const notes =
            document.querySelector(
                ".music-notes"
            );

        if(notes){

            notes.style.transform =
                `translate(${x}px,${y}px)`;
        }
    }
);