const phrases=["посмотреть ютуб","гулять с друзьями",
  "кататься на велосипеде","посидеть в телефоне","попить чай","поболтать по телефону"]
const button = document.querySelector(".button");
const image = document.querySelector(".image");
const phrase = document.querySelector(".phrase");

function getNumberandom() {
  return Math.floor(Math.random() * 6) + 1;
}

function getNumberimage(randomNumber) {
  if (randomNumber === 1) {
    image.src = `./image/${randomNumber}.gif`;
  } else {
    image.src = `./image/${randomNumber}.png`;
  }
}

function buttonClick() {
  const randomNumber=getNumberandom();
  getNumberimage(randomNumber());
  phrase.textContent=phrases[randomNumber()-1];
}

button.addEventListener("click", buttonClick);

const musicMans=['Трубодур','Осел',"Пес","Кот","Петух"];
console.log(musicMans);
console.log(musicMans[1]);
console.log(musicMans[3]);
console.log(musicMans[4]);
const year=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"]
console.log(year[8]);
console.log(year.length);
console.log(year);
console.log(phrases[1]);

phrase.textContent=phrases[getNumberandom()-1]





