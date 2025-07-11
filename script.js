 const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
 });

document.addEventListener("contextmenu",function(e){
    e.preventDefault()
},false)

function  page4Animation(){
    var elemC = document.querySelector("#elem-container")
    var fixed = document.querySelector("#fixed-image")
    var elems = document.querySelectorAll(".elem")
    elemC.addEventListener("mouseenter", function() {
        fixed.style.display = "block"
    })

    elemC.addEventListener("mouseleave", function() {
        fixed.style.display = "none"
    })

    elems.forEach(function(e) {
        e.addEventListener("mouseenter", function (){
            var image = e.getAttribute("data-image")
            fixed.style.backgroundImage = `url(${image})`
        })
    })
}

function  swiperAnimation(){
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        centeredslides: true,
        spaceBetween: 100,
    });
}

 function menuAnimation(){
    var menu = document.querySelector("nav h3")
    var full = document.querySelector("#full-scr")
    var navimg = document.querySelector("nav img")
    var flag = 0
    menu.addEventListener("click", function(){
        if (flag == 0){
            full.style.top = 0
            navimg.style.opacity =0
            flag = 1
        } else{
            full.style.top = "-100%"
            navimg.style.opacity =1
            flag = 0
        }
    })
 }

 function loaderAnimation(){
    var laoder = document.querySelector("#loader")
    setTimeout(function(){
        loader.style.top="-100%"
    },4200)
 }

 swiperAnimation()
 page4Animation()
 menuAnimation()
 loaderAnimation()
