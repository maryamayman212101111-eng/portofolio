var menuIcon=document.querySelector("#menuIcon")
var pages =document.querySelector("#pages")
menuIcon.addEventListener("click",function(){

pages.classList.toggle("show");

})


document.addEventListener("DOMContentLoaded", function() {
  var gear = document.querySelector(".gear");
  var slider = document.querySelector(".slider");
  var closeIcon = document.querySelector(".fa-xmark");

  gear.addEventListener("click", function() {
      gear.classList.add("d-none");
      slider.classList.remove("d-none");
  });

  closeIcon.addEventListener("click", function() {
      gear.classList.remove("d-none");
      slider.classList.add("d-none");
  });
});



var cairo = document.querySelector(".cairo");
var alexandria = document.querySelector(".alexandria");
var tajwal = document.querySelector(".tajwal");

cairo.addEventListener("click", function() {
    clearFonts();
    document.body.classList.add("cairoFont");
});

alexandria.addEventListener("click", function() {
    clearFonts();
    document.body.classList.add("alexandriaFont");
   
    
});

tajwal.addEventListener("click", function() {
    clearFonts();
    document.body.classList.add("tajwalFont");
});


function clearFonts(){
    document.body.classList.remove("alexandriaFont")
    document.body.classList.remove("tajwalFont")
    document.body.classList.remove("cairoFont")
    
}




function clearThemes() {
  document.body.classList.remove(
    "text-orange","text-pink","text-green","text-blue","text-purble",
    "bg-orange","bg-pink","bg-green","bg-blue","bg-purble"
  );
}

var ThemeCircles = document.querySelectorAll(".theme-circle");
ThemeCircles.forEach(circle => {
  circle.addEventListener("click", function () {
    clearThemes();
    document.body.classList.add(circle.dataset.text);
    document.body.classList.add(circle.dataset.bg);
  });
});

var rocket=document.querySelector("#rocket")
rocket.addEventListener("click",function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
})

var themeSwitch = document.querySelector(".theme-switch");

let lightMode = localStorage.getItem("lightMode");

function enableLightmode() {
  document.body.classList.add("lightMode");
  localStorage.setItem("lightMode", "active");
}

function disableLightmode() {
  document.body.classList.remove("lightMode");
  localStorage.setItem("lightMode", null);
}

if (lightMode === "active") {
  enableLightmode();
}

themeSwitch.addEventListener("click", function () {
  lightMode = localStorage.getItem("lightMode");
  if (lightMode !== "active") {
    enableLightmode();
  } else {
    disableLightmode();
  }
});



document.addEventListener("DOMContentLoaded", function() {
    var slider = document.querySelector(".cards-slider");
    var leftBtn = document.querySelector(".arrow.left");
    var rightBtn = document.querySelector(".arrow.right");

    rightBtn.addEventListener("click", function() {
        slider.scrollBy({ left: 200, behavior: "smooth" });
    });

    leftBtn.addEventListener("click", function() {
        slider.scrollBy({ left: -200, behavior: "smooth" });
    });
});
var btn1 = document.getElementById("btn1");
var btn2 = document.getElementById("btn2");
var btn3 = document.getElementById("btn3");
var btn4 = document.getElementById("btn4");
var btn5 = document.getElementById("btn5");

var design = document.querySelectorAll(".design");
var applications = document.querySelectorAll(".applications");
var websites = document.querySelectorAll(".websites");
var ecommerce = document.querySelectorAll(".e-commerce");

function hideAll() {
  design.forEach(el => el.style.display = "none");
  applications.forEach(el => el.style.display = "none");
  websites.forEach(el => el.style.display = "none");
  ecommerce.forEach(el => el.style.display = "none");
}

// Design
btn1.addEventListener("click", function () {
  hideAll();
  design.forEach(el => el.style.display = "block");
});

// Applications
btn2.addEventListener("click", function () {
  hideAll();
  applications.forEach(el => el.style.display = "block");
});

// Websites
btn3.addEventListener("click", function () {
  hideAll();
  websites.forEach(el => el.style.display = "block");
});

// All
btn4.addEventListener("click", function () {
  design.forEach(el => el.style.display = "block");
  applications.forEach(el => el.style.display = "block");
  websites.forEach(el => el.style.display = "block");
  ecommerce.forEach(el => el.style.display = "block");
});

// E-commerce
btn5.addEventListener("click", function () {
  hideAll();
  ecommerce.forEach(el => el.style.display = "block");
});