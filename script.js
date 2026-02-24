
const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});
// second
let swiper2 = new Swiper('.swiper2', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
   autoplay: {
   delay: 2000,
 },
 slidesPerView: 5,

});

let swiper4 = new Swiper('.swiper4', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
    grid: {
    col: 3,
  },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});
const carousel = document.getElementById("carousel");
const next = document.getElementById("next");
const prev = document.getElementById("prev")
const dots = document.getElementById("dots")

next.addEventListener("click",()=>{
  carousel.scrollLeft += 300;
})
prev.addEventListener("click",()=>{
  carousel.scrollLeft -= 300;
})
let startx = 0;
carousel.addEventListener("touchstart", e =>{
  startx = e.touches[0].clientX
})
carousel.addEventListener("touchend",e =>{
  let endx = e.changedTouches[0].clientX;
if(startx-endx > 50){
  carousel.scrollLeft += 300;
}else if(endx - startx > 50){
  carousel.scrollLeft -= 300;
}
})
const item = document.querySelectorAll(".item");
let currentIndex




