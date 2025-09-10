const data = [
  { src: "/gallery/main-card-1.jpg", desc: "Mandhala Chaanakya - First Meet", date: "30 Juli 2024" },
  { src: "/gallery/main-card-2.jpg", desc: "Ilmu Komputer 61 - First Meet", date: "4 Agustus 2024"  },
  { src: "/gallery/main-card-3.jpg", desc: "ST36 - First Meet", date: "14 Agustus 2024"},
  { src: "/gallery/main-card-4.jpg", desc: "ST36 - Black", date: "26 Agustus 2024"},
  { src: "/gallery/main-card-5.jpg", desc: "Ilmu Komputer ST36 - Gimmick", date: "20 November 2024"},
  { src: "/gallery/main-card-6.jpg", desc: "ST36 - KRB", date: "20 November 2024"},
  { src: "/gallery/main-card-7.jpg", desc: "Ilmu Komputer ST36 - Imoetz", date: "29 November 2024"}
];

let current = 0;

const img = document.getElementById("card-image");
const desc = document.getElementById("card-desc");
const card = document.querySelector(".card");
const date = document.getElementById("card-date")

document.getElementById("next").addEventListener("click", function () {
  current = (current + 1) % data.length;
  animateCard();
});

document.getElementById("prev").addEventListener("click", function () {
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
  img.alt = data[current].desc;
  desc.textContent = data[current].desc;
  date.textContent = data[current].date;
}

const nicknames = ['Pipar', 'Rapip', 'Pipil', 'Ilmany'];
const el        = document.getElementById('nickname');

let nameIndex = 0;  
let charIndex = 0;  
let deleting  = false;

function tick() {
  const current = nicknames[nameIndex];

  if (!deleting) {
    el.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(tick, 3000);
      return;
    }
  } else {
    el.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      // pindah ke nama berikutnya
      deleting  = false;
      nameIndex = (nameIndex + 1) % nicknames.length;
    }
  }

  // kecepatan ketik dan hapus bisa diatur di sini
  setTimeout(tick, deleting ? 60 : 100);
}

// mulai animasi saat halaman dimuat
tick();