const res = document.getElementById('result');
const headerb = document.querySelector(".headerb__div2")
let num = 0;
document.getElementById('num2').addEventListener('click', () => {
    num++;
    res.innerHTML = num;
    headerb.innerHTML = parseFloat(res.innerHTML) + parseFloat(res2.innerHTML);
})  
document.getElementById('num1').addEventListener('click', () =>{
    num--;
    res.innerHTML = num;
    headerb.innerHTML = parseFloat(res.innerHTML) + parseFloat(res2.innerHTML);

}) 

const res2 = document.getElementById('result2');
let num2 = 0;
document.getElementById('num4').addEventListener('click', () => {
    num2++;
    res2.innerHTML = num2;
    headerb.innerHTML = parseFloat(res.innerHTML) + parseFloat(res2.innerHTML);

})  
document.getElementById('num3').addEventListener('click', () =>{
    num2--;
    res2.innerHTML = num2;
    headerb.innerHTML = parseFloat(res.innerHTML) + parseFloat(res2.innerHTML);

}) 
const bannerOne = document.querySelector(".banner__one")

document.getElementById('search-input').addEventListener('click', () =>{
    bannerOne.style.display = "none";
})
function myFunction() {
    var input, filter, cards, cardContainer, title, i;
    input = document.querySelector(".header__input");
    filter = input.value.toUpperCase();
    cardContainer = document.querySelector(".nom");
    cards = cardContainer.querySelectorAll(".aksiya__card");
    for (i = 0; i < cards.length; i++) {
        title = cards[i].querySelector(".aksiyacard__title");

        if (title.innerText.toUpperCase().indexOf(filter) > -1) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
      }
    }
  }
var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// modal start 

const joyicon = document.querySelector(".headerright__div2")
const chiqish = document.querySelector(".chiqish__div")
const modal = document.querySelector(".modal__ower")
const davlat = document.querySelectorAll(".davlatlar")
const davlatb = document.querySelector(".alohidab")
const davlatd = document.querySelector(".davlatd")
const viloyatb = document.querySelector(".viloyatb")
const viloyatd = document.querySelector(".viloyatd")
const viloyat = document.querySelectorAll(".viloyat");
const tumanb = document.querySelector(".tumanb")
const tumand = document.querySelector(".tumand")
const tuman = document.querySelectorAll(".tuman")

for(let k = 0; k < viloyat.length; k++){
  viloyat[k].addEventListener("click", () =>{
    viloyatd.style.display = "none"
    tumand.style.display = "flex"
    davlatd.style.display = "none"
    davlatb.style.color = "black"
    viloyatb.style.color = "black"
    tumanb.style.color = "red"
  })
}

for(let m = 0; m < davlat.length; m++){
  davlat[m].addEventListener("click", () =>{
  
    viloyatd.style.display = "flex"
    tumand.style.display = "none"
    davlatd.style.display = "none"
    davlatb.style.color = "black"
    viloyatb.style.color = "red"
    tumanb.style.color = "black"
  })
}

for(let n = 0; n < tuman.length; n++){
  tuman[n].addEventListener("click", () =>{
  
    viloyatd.style.display = "none"
  tumand.style.display = "none"
  davlatd.style.display = "flex"
  davlatb.style.color = "red"
  viloyatb.style.color = "black"
  tumanb.style.color = "black"
  })
}

joyicon.addEventListener("click", () =>{
  modal.style.display = "flex"

    chiqish.addEventListener("click", () =>{
      modal.style.display = "none"
    })
})
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
davlatb.addEventListener("click", () =>{
  viloyatd.style.display = "none"
  tumand.style.display = "none"
  davlatd.style.display = "flex"
  davlatb.style.color = "red"
  viloyatb.style.color = "black"
  tumanb.style.color = "black"
})
viloyatb.addEventListener("click", () =>{
  viloyatd.style.display = "flex"
  tumand.style.display = "none"
  davlatd.style.display = "none"
  davlatb.style.color = "black"
  viloyatb.style.color = "red"
  tumanb.style.color = "black"
})
tumanb.addEventListener("click", () =>{
  viloyatd.style.display = "none"
  tumand.style.display = "flex"
  davlatd.style.display = "none"
  davlatb.style.color = "black"
  viloyatb.style.color = "black"
  tumanb.style.color = "red"
})



