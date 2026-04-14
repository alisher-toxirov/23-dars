//DOM 

//elementlarga ulanish 

//1-usul tag orqali ulanish
//  const title = document.getElementsByTagName("h2");
// console.log(title);

//2-usul class orqali ulanish
// const title2 = document.getElementsByClassName("title2");
// console.log(title2);

//3-usul id orqali ulanish
// const title3 = document.getElementById("title");
// console.log(title3);

//querySelector and querySelectorAll
// const title4 = document.querySelector(".title2");
// console.log(title4);

//JS da Html elementlarini yaratish

const text = document.createElement('p')
//Unga bir narsa push atish
text.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing"

//bir sina saqlab olish
const card = document.querySelector(".card")
//Keyin uni ichina yuborish
card.append(text)
console.log(card);

//Style css
text.style.color='red'
text.style.fontFamily='system-ui'
text.style.textAlign='center'
