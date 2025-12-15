const korzinabtn = document.querySelector(".headerb__div2");
const res = document.getElementById('result');
const chislo = document.querySelector(".korzinka-chislo2")
const chislo2 = document.querySelector(".korzinka-chislo3")
const chislo3 = document.querySelector(".korzinka-chislo4")
const chislo1m = document.querySelector(".chislo1")
const chislo2m = document.querySelector(".chislo2")
const chislo3m = document.querySelector(".chislo3")
const birlik =document.querySelector(".birlik-soni")
const yakuniy = document.querySelector(".yakuniy-vazn")
const buyurtmanarx = document.querySelector(".buyurtma-narx")
const jami = document.querySelector(".span4")
const dastafka = document.querySelector(".dastafka")
const yakuniyvazn2 = document.querySelector(".salom")
const promokod = document.querySelector(".promokod2")
let yakuniyvazn = parseInt(yakuniyvazn2.innerHTML)
const inputpro = document.querySelector(".inputpro");
const sent = document.querySelector(".sent");


const promokodlar = [
    {
        id: 1,
         code: "AA70",
         summa: "210"
    },
    {
        id: 2,
         code: "AA71",
         summa: "220"
    },   
    {
        id: 3,
         code: "AA72",
         summa: "230"
    },   
    {
        id: 4,
         code: "AA73",
         summa: "240"
    },   
    {
        id: 5,
         code: "AA74",
         summa: "250"
    },   
    {
        id: 6,
         code: "AA75",
         summa: "260"
    },
    {
        id: 7,
         code: "AA76",
         summa: "260"
    }, 
    {
        id: 8,
         code: "AA77",
         summa: "260"
    }, 
    {
        id: 9,
         code: "AA78",
         summa: "260"
    }, 
    {
        id: 10,
         code: "AA79",
         summa: "260"
    } 

]

const form = document.querySelector(".form");


form.addEventListener("submit", function(event) {
    event.preventDefault();
    let tek = false; 
    for (let i = 0; i < promokodlar.length; i++) {
        if (promokodlar[i].code === inputpro.value) {
            promokod.innerHTML = (promokodlar[i].summa);
            tek = true; 
            break; 
        }
    }
    if (!tek) {
        console.log("xato"); 
    }
    form.reset();
});



// let buyurtmanarxi = parseInt(buyurtmanarx.innerHTML)
let num = 1;
let nom = 410;
let narxi = 34000;
document.getElementById('num2').addEventListener('click', () => {
    num++;
    chislo.innerHTML = nom * num+" тг.";
    chislo1m.innerHTML = (nom * num)+" тг./шт.";
    res.innerHTML = num;
    korzinabtn.innerHTML = num+num2+num3;
    birlik.innerHTML = num+num2+num3;
    yakuniy.innerHTML =  num * yakuniyvazn + num2*yakuniyvazn+num3*yakuniyvazn + " г.";
    dastafka.innerHTML = (10* parseFloat(yakuniy.innerHTML))/100 + " тг.";
    buyurtmanarx.innerHTML = (num+num2+num3)*410 + " тг.";
    jami.innerHTML = parseFloat(buyurtmanarx.innerHTML) - parseFloat(promokod.innerHTML) + parseFloat(dastafka.innerHTML) + " тг."; 
})  
document.getElementById('num1').addEventListener('click', () =>{
    num--;
    res.innerHTML = num;
    korzinabtn.innerHTML = num+num2+num3;
    chislo.innerHTML = nom * num+" тг.";
    chislo1m.innerHTML = (nom * num)+" тг./шт.";
    birlik.innerHTML = num+num2+num3;
    dastafka.innerHTML = (10* parseFloat(yakuniy.innerHTML))/100 + " тг.";
    yakuniy.innerHTML = num * yakuniyvazn + num2*yakuniyvazn+num3*yakuniyvazn  + " г.";
    buyurtmanarx.innerHTML = (num+num2+num3)*410 + " тг.";
    jami.innerHTML = parseFloat(buyurtmanarx.innerHTML) - parseFloat(promokod.innerHTML) + parseFloat(dastafka.innerHTML) + " тг.";
}) 
const res2 = document.getElementById('result2');
let num2 = 1;


document.getElementById('num4').addEventListener('click', () => {
    num2++;
    res2.innerHTML = num2;
    korzinabtn.innerHTML = num+num2+num3;
    chislo2.innerHTML = nom * num2+" тг.";
    chislo2m.innerHTML = (nom * num2)+" тг./шт.";
    birlik.innerHTML = num+num2+num3;
    dastafka.innerHTML = (10* parseFloat(yakuniy.innerHTML))/100 + " тг.";
    yakuniy.innerHTML = num * yakuniyvazn + num2*yakuniyvazn+num3*yakuniyvazn  + " г.";
    buyurtmanarx.innerHTML = (num+num2+num3)*410 + " тг.";
    jami.innerHTML = parseFloat(buyurtmanarx.innerHTML) - parseFloat(promokod.innerHTML) + parseFloat(dastafka.innerHTML) + " тг.";
})  
document.getElementById('num3').addEventListener('click', () =>{
    num2--;
    res2.innerHTML = num2;
    korzinabtn.innerHTML = num+num2+num3;
    chislo2.innerHTML = nom * num2+" тг.";
    chislo2m.innerHTML = (nom * num2)+" тг./шт.";
    birlik.innerHTML = num+num2+num3;
    dastafka.innerHTML = (10* parseFloat(yakuniy.innerHTML))/100 + " тг.";
    yakuniy.innerHTML = num * yakuniyvazn + num2*yakuniyvazn+num3*yakuniyvazn  + " г.";
    buyurtmanarx.innerHTML = (num+num2+num3)*410 + " тг.";
    jami.innerHTML = parseFloat(buyurtmanarx.innerHTML) - parseFloat(promokod.innerHTML) + parseFloat(dastafka.innerHTML) + " тг.";
}) 
const res3 = document.getElementById('result3');
let num3 = 1;

document.getElementById('num6').addEventListener('click', () => {
    num3++;
    res3.innerHTML = num3;
    korzinabtn.innerHTML = num+num2+num3;
    chislo3.innerHTML = nom * num3+" тг.";
    chislo3m.innerHTML = (nom * num3)+" тг./шт.";
    birlik.innerHTML = num+num2+num3;
    dastafka.innerHTML = (10* parseFloat(yakuniy.innerHTML))/100 + " тг.";
    yakuniy.innerHTML = num * yakuniyvazn + num2*yakuniyvazn+num3*yakuniyvazn  + " г.";
    buyurtmanarx.innerHTML = (num+num2+num3)*410 + " тг.";
    jami.innerHTML = parseFloat(buyurtmanarx.innerHTML) - parseFloat(promokod.innerHTML) + parseFloat(dastafka.innerHTML) + " тг.";
})  
document.getElementById('num5').addEventListener('click', () =>{
    num3--;
    res3.innerHTML = num3;
    korzinabtn.innerHTML = num+num2+num3;
    chislo3.innerHTML = nom * num3+" тг.";
    chislo3m.innerHTML = (nom * num3)+" тг./шт.";
    birlik.innerHTML = num+num2+num3;
    dastafka.innerHTML = (10* parseFloat(yakuniy.innerHTML))/100 + " тг.";
    yakuniy.innerHTML = num * yakuniyvazn + num2*yakuniyvazn+num3*yakuniyvazn + " г.";
    buyurtmanarx.innerHTML = (num+num2+num3)*410 + " тг.";
    jami.innerHTML = parseFloat(buyurtmanarx.innerHTML) - parseFloat(promokod.innerHTML) + parseFloat(dastafka.innerHTML) + " тг.";
}) 


const konfetbox = document.querySelector('.konfet-box1');
document.getElementById("none").addEventListener('click', () =>{
    konfetbox.style.display = "none";
})
const konfetbox2 = document.querySelector('.konfet-box2');
document.getElementById("none2").addEventListener('click', () =>{
    konfetbox2.style.display = "none";
})
const konfetbox3 = document.querySelector('.konfet-box3');
document.getElementById("none3").addEventListener('click', () =>{
    konfetbox3.style.display = "none";
})


const btn = document.querySelector('.promokod')

const modal = document.getElementById("myModal");
var span = document.getElementsByClassName("close")[0];
const sentModal  =document.querySelector(".sent");
// When the user clicks on the button, open the modal
btn.onclick = function() {
  modal.style.display = "block";
}
span.onclick = function() {
    modal.style.display = "none";
}

sentModal.onclick = function() {
    modal.style.display = "none";
}
// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}


