const phrases = [
  "посмотреть ютуб",
  "гулять с друзьями",
  "кататься на велосипеде",
  "посидеть в телефоне",
  "попить чай",
  "поболтать по телефону",
];

const images = [
  "./image/1.gif",
  "./image/2.png",
  "./image/3.png",
  "./image/4.png",
  "./image/5.png",
  "./image/6.png",
];

const button = document.querySelector(".button");
const image = document.querySelector(".image");
const phrase = document.querySelector(".phrase");

function getNumberandom() {
  return Math.floor(Math.random() * 6);
}

function buttonClick() {
  const randomNumber = getNumberandom();
 image.src = images[randomNumber];
  phrase.textContent = phrases[randomNumber];
}

button.addEventListener("click", buttonClick);
