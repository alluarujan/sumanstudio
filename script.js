const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// Lightbox
images.forEach(img=>{
img.addEventListener("click",()=>{
lightbox.classList.add("active");
lightboxImg.src = img.src;
});
});
lightbox.addEventListener('click', () => {
  lightbox.style.display = "none";
});

closeBtn.addEventListener("click",()=>{
lightbox.classList.remove("active");
});

lightbox.addEventListener("click",(e)=>{
if(e.target !== lightboxImg){
lightbox.classList.remove("active");
}
});

// Navbar scroll effect
window.addEventListener("scroll",()=>{
const navbar=document.querySelector(".navbar");
navbar.classList.toggle("scrolled",window.scrollY>50);
});

document.addEventListener("DOMContentLoaded", function(){
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(toggle){
toggle.addEventListener("click", function(){
navLinks.classList.toggle("active");
});
}

});
let currentIndex = 0;

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

images.forEach((img,index)=>{
img.addEventListener("click",()=>{
currentIndex = index;
});
});

nextBtn.addEventListener("click",()=>{
currentIndex++;
if(currentIndex >= images.length){
currentIndex = 0;
}
lightboxImg.src = images[currentIndex].src;
});

prevBtn.addEventListener("click",()=>{
currentIndex--;
if(currentIndex < 0){
currentIndex = images.length - 1;
}
lightboxImg.src = images[currentIndex].src;
});

closeBtn.addEventListener("click",()=>{
lightbox.classList.remove("active");
lightboxVideo.pause();
lightboxVideo.src = "";
});