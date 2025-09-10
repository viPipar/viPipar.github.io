const data = [
  {src:"/html-work-gallery/dbu-1.png"},
  {src:"/html-work-gallery/dbu-2.png"},
  {src:"/html-work-gallery/dbu-3.png"},
  {src:"/html-work-gallery/dbu-4.png"},
  {src:"/html-work-gallery/dbu-5.png"},
  {src:"/html-work-gallery/dbu-6.png"},
  {src:"/html-work-gallery/dbu-7.png"}
];

let current = 0;

const img = document.getElementById("dbu-image");
const card = document.querySelector(".game-dbu-card");

document.getElementById("next-dbu").addEventListener("click", function () {
  current = (current + 1) % data.length;
  animateCard();
});

document.getElementById("prev-dbu").addEventListener("click", function () {
  current = (current - 1 + data.length) % data.length;
  animateCard();
});

function animateCard() {
  card.style.transform = "translateX(20px)";
  setTimeout(function () {
    updateCard();
    card.style.transform = "translateX(0)";
  }, 150);
}

function updateCard() {
  img.src = data[current].src;
}

const data_catas = [
  {src:"/html-work-gallery/catas-1.png"},
  {src:"/html-work-gallery/catas-2.png"},
  {src:"/html-work-gallery/catas-3.png"},
  {src:"/html-work-gallery/catas-4.png"},
  {src:"/html-work-gallery/catas-5.png"},
  {src:"/html-work-gallery/catas-6.png"},
  {src:"/html-work-gallery/catas-7.png"},
  {src:"/html-work-gallery/catas-8.png"}
];

let current_catas = 0

const img_catas = document.getElementById("catas-image");
const card_catas = document.querySelector(".game-catas-card");

document.getElementById("next-catas").addEventListener("click", function () {
  current_catas = (current_catas + 1) % data_catas.length;
  animateCardCatas();
});

document.getElementById("prev-catas").addEventListener("click", function () {
  current_catas = (current_catas - 1 + data_catas.length) % data_catas.length;
  animateCardCatas();
});

function animateCardCatas() {
  card_catas.style.transform = "translateX(20px)";
  setTimeout(function () {
    updateCardCatas();
    card_catas.style.transform = "translateX(0)";
  }, 150);
}

function updateCardCatas() {
  img_catas.src = data_catas[current_catas].src;
}