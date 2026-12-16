const button= document.querySelector('.button');
console.log(button);
const image= document.querySelector('.image');
console.log(image);
const phrase= document.querySelector('.phrase');
console.log(phrase);
console.log(phrase.textContent);
phrase.textContent="программировать"
console.log(image.src);
const randomNumber=1
 
function getNumberandom(){
return  Math.floor(Math.random()*6+1)

console.log(getNumberandom());


button.addEventListener("click",function(){
 console.log("кнопка нажата");
 phrase.textContent="кнопка нажата"
 image.src= './image/${randomNumber}.png'
});
 }
//const a=45;
//const b=68;
//const a=45;
//const b=68;
//function getPerimetr(a,b){
  //  return(a+b)*2;
//}
//console.log("room1",getPerimetr(34,45));
//console.log("room2",getPerimetr(56,87));
//console.log("room3",getPerimetr(78,78));

//function sayHello(name,age){
 //return "Hello"+name;
 
//}
//let Hello=sayHello("Askar")
//sayHello("askar",12);
//sayHello("ruslan",12);
//sayHello("vadim",12);
//sayHello("kirill",12);
//sayHello("askar",12);
//console.log(Hello);

//sayHello("ruslan",12);
//sayHello("vadim",12);
//sayHello("kirill",12);

    



