document.addEventListener("DOMContentLoaded", function () {

```
/* =========================
   STAGE DROPDOWN
========================= */

const stageSelect =
document.getElementById("stageSelect");

if(stageSelect){

    stageSelect.addEventListener(
    "change",

    function(){

        if(this.value !== ""){

            window.location.href =
            this.value;

        }

    });

}


/* =========================
   TIMING DROPDOWN
========================= */

const timingSelect =
document.getElementById("timingSelect");

if(timingSelect){

    timingSelect.addEventListener(
    "change",

    function(){

        if(this.value !== ""){

            window.location.href =
            this.value;

        }

    });

}


/* =========================
   SLOT CLICK ANIMATION
========================= */

const slots =
document.querySelectorAll(".slot");

slots.forEach(function(slot){

    slot.addEventListener(
    "click",

    function(){

        slot.style.transform =
        "scale(0.95)";

        setTimeout(function(){

            slot.style.transform =
            "";

        },150);

    });

});


/* =========================
   DATE ANIMATION
========================= */

const dates =
document.querySelectorAll(".date-item");

dates.forEach(function(date){

    date.addEventListener(
    "mouseenter",

    function(){

        date.style.transform =
        "translateY(-4px)";

    });

    date.addEventListener(
    "mouseleave",

    function(){

        date.style.transform =
        "translateY(0px)";

    });

});


/* =========================
   SEARCH BAR EFFECT
========================= */

const searchInput =
document.querySelector(
".search-box input"
);

if(searchInput){

    searchInput.addEventListener(
    "focus",

    function(){

        searchInput.style.transform =
        "scale(1.02)";

    });

    searchInput.addEventListener(
    "blur",

    function(){

        searchInput.style.transform =
        "scale(1)";

    });

}


/* =========================
   CARD REVEAL ANIMATION
========================= */

const cards =
document.querySelectorAll(
".event-card"
);

const observer =
new IntersectionObserver(

    function(entries){

        entries.forEach(function(entry){

            if(entry.isIntersecting){

                entry.target.style.opacity =
                "1";

                entry.target.style.transform =
                "translateY(0px)";

            }

        });

    },

    {
        threshold:0.15
    }

);

cards.forEach(function(card){

    card.style.opacity = "0";

    card.style.transform =
    "translateY(25px)";

    card.style.transition =
    "0.7s ease";

    observer.observe(card);

});
```

});


