// ELEMENTLAR
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const openBtn = document.getElementById("openBtn");

const musicBtn = document.querySelector(".music-btn");
const music = document.getElementById("music");

const langBtns = document.querySelectorAll(".lang-btn");

// OPEN ENVELOPE
openBtn.addEventListener("click", () => {
  intro.style.display = "none";
  invitation.style.display = "block";

  // music autoplay
  music.play().catch(() => {});

  // tepaga scroll
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// MUSIC TOGGLE
let playing = false;

musicBtn.addEventListener("click", () => {
  if (playing) {
    music.pause();
    musicBtn.innerHTML = "🎵";
    playing = false;
  } else {
    music.play();
    musicBtn.innerHTML = "🔊";
    playing = true;
  }
});


// COUNTDOWN
const weddingDate = new Date("Jun 20, 2026 18:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("days").innerHTML = "00";
    document.getElementById("hours").innerHTML = "00";
    document.getElementById("minutes").innerHTML = "00";
    document.getElementById("seconds").innerHTML = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) /
    1000
  );

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();


// LANGUAGE SWITCH
const texts = {
  uz: {
    open: "Ochish"
  },
  ru: {
    open: "Открыть"
  }
};

langBtns.forEach(btn => {
  btn.addEventListener("click", () => {

    langBtns.forEach(item =>
      item.classList.remove("active")
    );

    btn.classList.add("active");

    const lang = btn.innerText.toLowerCase();

    openBtn.innerText = texts[lang].open;
  });
});


// SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll("section").forEach(sec => {
  sec.style.opacity = "0";
  sec.style.transform = "translateY(60px)";
  sec.style.transition = "1s";

  observer.observe(sec);
});


