const cursor =
document.querySelector('.cursor');

const button =
document.querySelector('.join-btn');

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

/* =========================
   CURSOR POSITION
========================= */

window.addEventListener('mousemove', (e)=>{

  mouseX = e.clientX;
  mouseY = e.clientY;

});

/* =========================
   SMOOTH ANIMATION
========================= */

function animateCursor(){

  currentX +=
  (mouseX - currentX) * 0.12;

  currentY +=
  (mouseY - currentY) * 0.12;

  cursor.style.left =
  currentX + 'px';

  cursor.style.top =
  currentY + 'px';

  requestAnimationFrame(
    animateCursor
  );

}

animateCursor();

/* =========================
   BUTTON HOVER
========================= */

button.addEventListener('mouseenter', ()=>{

  cursor.classList.add('active');

});

button.addEventListener('mouseleave', ()=>{

  cursor.classList.remove('active');

});