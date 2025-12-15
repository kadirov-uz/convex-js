const right = document.querySelector("right");
const right2 = document.querySelector("right2");
const bos1 = document.querySelector(".bos1");
const bos2 = document.querySelector(".bos2");
const bos3 = document.querySelector(".bos3");
const bos4 = document.querySelector(".bos4");
const bos5 = document.querySelector(".bos5");
document.querySelector('.bos2').addEventListener('click', () =>{
    document.querySelector(".right").style.display = "none";
    document.querySelector(".right2").style.display = "block";
    document.querySelector(".right3").style.display = "none";
    document.querySelector(".right4").style.display = "none";
    document.querySelector(".right5").style.display = "none";
    bos1.style.color = "black"
    bos3.style.color = "black"
    bos4.style.color = "black"
    bos5.style.color = "black"
    bos2.style.color = "#2bab0d"
    
})
document.querySelector('.bos1').addEventListener('click', () =>{
    document.querySelector(".right").style.display = "block";
    document.querySelector(".right3").style.display = "none";
    document.querySelector(".right4").style.display = "none";
    document.querySelector(".right5").style.display = "none";
    document.querySelector(".right2").style.display = "none";
    bos2.style.color = "black"
    bos3.style.color = "black"
    bos4.style.color = "black"
    bos5.style.color = "black"
    bos1.style.color = "#2bab0d"
    
})
document.querySelector('.bos3').addEventListener('click', () =>{
    document.querySelector(".right").style.display = "none";
    document.querySelector(".right2").style.display = "none";
    document.querySelector(".right4").style.display = "none";
    document.querySelector(".right5").style.display = "none";
    document.querySelector(".right3").style.display = "block";
    bos2.style.color = "black"
    bos1.style.color = "black"
    bos4.style.color = "black"
    bos5.style.color = "black"
    bos3.style.color = "#2bab0d"
    
})
document.querySelector('.bos4').addEventListener('click', () =>{
    document.querySelector(".right").style.display = "none";
    document.querySelector(".right2").style.display = "none";
    document.querySelector(".right3").style.display = "none";
    document.querySelector(".right5").style.display = "none";
    document.querySelector(".right4").style.display = "block";
    bos2.style.color = "black"
    bos1.style.color = "black"
    bos3.style.color = "black"
    bos5.style.color = "black"
    bos4.style.color = "#2bab0d"
    
})
document.querySelector('.bos5').addEventListener('click', () =>{
    document.querySelector(".right").style.display = "none";
    document.querySelector(".right2").style.display = "none";
    document.querySelector(".right3").style.display = "none";
    document.querySelector(".right4").style.display = "none";
    document.querySelector(".right5").style.display = "block";
    bos2.style.color = "black"
    bos1.style.color = "black"
    bos3.style.color = "black"
    bos4.style.color = "black"
    bos5.style.color = "#2bab0d"
    
})

document.querySelector('.tahrirlash').addEventListener('click', () =>{
    right.reset()
})
const promokodr1 = document.querySelector(".promokodr1");
document.querySelector(".aktiv2").addEventListener("click", () =>{
    document.querySelector(".pro-container2").style.display = "flex";
    document.querySelector(".pro-container1").style.display = "none";
    document.querySelector(".aktiv2").style.color = "#46C578";
    document.querySelector(".aktiv1").style.color = "#A7AED2";
    document.querySelector(".aktiv2").style.borderBottom = "4px solid #46C578";
    document.querySelector(".aktiv2").style.paddingTop = "12px";
    document.querySelector(".aktiv1").style.borderBottom = "none";
})
document.querySelector(".aktiv1").addEventListener("click", () =>{
    document.querySelector(".pro-container1").style.display = "flex";
    document.querySelector(".pro-container2").style.display = "none";
    document.querySelector(".aktiv1").style.color = "#46C578";
    document.querySelector(".aktiv2").style.color = "#A7AED2";
    document.querySelector(".aktiv1").style.borderBottom = "4px solid #46C578";
    document.querySelector(".aktiv1").style.paddingTop = "12px";
    document.querySelector(".aktiv2").style.borderBottom = "none";

})

document.querySelector(".aktiv6").addEventListener("click", () =>{
    document.querySelector(".right4-body2").style.display = "block";
    document.querySelector(".right4-body").style.display = "none";
    document.querySelector(".aktiv6").style.color = "#46C578";
    document.querySelector(".aktiv5").style.color = "#A7AED2";
    document.querySelector(".aktiv6").style.borderBottom = "4px solid #46C578";
    document.querySelector(".aktiv6").style.paddingTop = "12px";
    document.querySelector(".aktiv5").style.borderBottom = "none";
})
document.querySelector(".aktiv5").addEventListener("click", () =>{
    document.querySelector(".right4-body").style.display = "block";
    document.querySelector(".right4-body2").style.display = "none";
    document.querySelector(".aktiv5").style.color = "#46C578";
    document.querySelector(".aktiv6").style.color = "#A7AED2";
    document.querySelector(".aktiv5").style.borderBottom = "4px solid #46C578";
    document.querySelector(".aktiv5").style.paddingTop = "12px";
    document.querySelector(".aktiv6").style.borderBottom = "none";
})





