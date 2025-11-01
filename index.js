const slidesData = [
  {
    title: "Your Community Hospital Providing Generations of Caring",
    para: "Professional staff, compassionate care — we treat every patient like family.",
    img: "images/1.png",
  },
  {
    title: "Care You Can Trust",
    para: "Modern facilities and experienced doctors ready to support your health journey.",
    img: "images/2.png",
  },

  {
    title: "Specialized Departments",
    para: "Cardiology, orthopedics, physiotherapy and more — integrated care under one roof.",
    img: "images/4.png",
  },
  {
    title: "Patient First Approach",
    para: "Personalized treatment plans focused on recovery, dignity and comfort.",
    img: "images/5.png",
  },
  {
    title: "Trusted by Generations",
    para: "Decades of service, thousands of happy patients — care that spans generations.",
    img: "images/1.png",
  },
];

/* Config */
const AUTO_PLAY_MS = 3000;
let current = 0;
let timer = null;

/* DOM refs */
const numsWrap = document.getElementById("numsWrap");
const slidesWrap = document.getElementById("slidesWrap");

/* Build left numbers (01, 02, ...) */
function buildNumbers() {
  numsWrap.innerHTML = "";
  slidesData.forEach((s, idx) => {
    const n = document.createElement("div");
    n.className = "num" + (idx === 0 ? " active" : "");
    n.dataset.i = idx;
    // pad 0
    const label = String(idx + 1).padStart(2, "0");
    n.innerText = label;
    n.addEventListener("click", () => {
      goTo(idx);
      restartAuto();
    });
    numsWrap.appendChild(n);
  });
}

/* Build slide DOM (absolute slides) */
function buildSlides() {
  slidesWrap.innerHTML = "";
  slidesData.forEach((s, idx) => {
    const outer = document.createElement("div");
    outer.className = "slide" + (idx === 0 ? " active" : "");
    outer.id = "s" + idx;

    outer.innerHTML = `
      <div class="row h-100 gx-0">
        <div class="col-md-6 content-col">
          <div class="content-box">
            <h1 class="slide-title">${s.title}</h1>
            <p class="slide-para">${s.para}</p>
            <button class="btn-appoint">Make Appointment</button>
          </div>
        </div>
        <div class="col-md-6 image-col">
          <img class="hero-img" src="${s.img}" alt="${escapeHtml(s.title)}" />
        </div>
      </div>
    `;
    slidesWrap.appendChild(outer);
  });
}

/* safe html escape for alt text */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, function (m) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[m];
  });
}

/* switch slides */
function goTo(n) {
  if (n === current) return;
  const prev = current;
  const prevEl = document.getElementById("s" + prev);
  const nextEl = document.getElementById("s" + n);

  // text small animate out
  const prevTitle = prevEl.querySelector(".slide-title");
  const prevPara = prevEl.querySelector(".slide-para");
  prevTitle.classList.add("text-fade");
  prevPara.classList.add("text-fade");

  // set classes for slide motion
  prevEl.className = "slide prev";
  nextEl.className = "slide active";

  // update numbers active class
  document
    .querySelectorAll(".left-numbers .num")
    .forEach((el) => el.classList.remove("active"));
  const numEl = numsWrap.querySelector(`[data-i="${n}"]`);
  if (numEl) numEl.classList.add("active");

  current = n;

  // small timeout to reveal text on new slide
  setTimeout(() => {
    const curEl = document.getElementById("s" + current);
    const curTitle = curEl.querySelector(".slide-title");
    const curPara = curEl.querySelector(".slide-para");
    // reset fade -> enter
    curTitle.classList.remove("text-fade");
    curPara.classList.remove("text-fade");
  }, 180);
}

/* auto play */
function startAuto() {
  stopAuto();
  timer = setInterval(() => {
    const next = (current + 1) % slidesData.length;
    goTo(next);
  }, AUTO_PLAY_MS);
}
function stopAuto() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
function restartAuto() {
  stopAuto();
  startAuto();
}

/* keyboard left/right support (nice-to-have) */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    goTo((current - 1 + slidesData.length) % slidesData.length);
    restartAuto();
  }
  if (e.key === "ArrowRight") {
    goTo((current + 1) % slidesData.length);
    restartAuto();
  }
});

/* touch / swipe support for mobile */
(function addTouch() {
  let startX = 0,
    endX = 0;
  slidesWrap.addEventListener(
    "touchstart",
    (e) => (startX = e.changedTouches[0].clientX)
  );
  slidesWrap.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;
    const delta = endX - startX;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      goTo((current + 1) % slidesData.length);
      restartAuto();
    } else {
      goTo((current - 1 + slidesData.length) % slidesData.length);
      restartAuto();
    }
  });
})();

buildNumbers();
buildSlides();
startAuto();
// SEARCH OVERLAY
const searchBtn = document.getElementById("search-btn");
const searchOverlay = document.getElementById("search-overlay");
const closeSearch = document.getElementById("close-search");

if (searchBtn && searchOverlay) {
  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchOverlay.classList.add("active");
  });
}

if (closeSearch && searchOverlay) {
  closeSearch.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
  });
}

// SIDE MENU
const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeMenu = document.getElementById("close-menu");

if (menuBtn && sideMenu) {
  menuBtn.addEventListener("click", (e) => {
    e.preventDefault();
    sideMenu.classList.add("active");
  });
}

if (closeMenu && sideMenu) {
  closeMenu.addEventListener("click", () => {
    sideMenu.classList.remove("active");
  });
}

// Statistics baar start
document.addEventListener("DOMContentLoaded", function () {
  const progressBars = document.querySelectorAll(".progress-bar-fill");

  function animateBars() {
    progressBars.forEach((bar) => {
      const barTop = bar.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (barTop < windowHeight - 50) {
        const value = bar.getAttribute("data-progress");
        bar.style.width = value + "%";
      }
    });
  }

  window.addEventListener("scroll", animateBars);
  animateBars();
});

// Statistics baar end
