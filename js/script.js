// Скрипт сайту: меню для телефона і кнопка "Вгору"

// кнопка меню на маленьких екранах
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("mainNav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// кнопка "Вгору" з'являється, коли прокрутили сторінку вниз
var toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    toTop.style.display = "block";
  } else {
    toTop.style.display = "none";
  }
});

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
