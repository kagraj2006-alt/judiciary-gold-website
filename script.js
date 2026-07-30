/* =====================================
   JUDICIARY GOLD - PREMIUM JAVASCRIPT
===================================== */

// Sticky Navbar
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        navbar.style.background = "#090909";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.45)";
    } else {
        navbar.style.background = "rgba(10,10,10,.75)";
        navbar.style.boxShadow = "none";
    }
});

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior:"smooth"
            });

            navLinks.classList.remove("active");
        }
    });
});

// Counter Animation
const counters = document.querySelectorAll(".stat-box h2, .result-card h2");

const runCounter = (counter) => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const speed = target / 100;

    const update = () => {

        count += speed;

        if(count < target){

            counter.innerText = Math.floor(count);

            requestAnimationFrame(update);

        }else{

            counter.innerText = target + "+";

        }

    };

    update();

};

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

runCounter(entry.target);

observer.unobserve(entry.target);

}

});

});

counters.forEach(counter=>{

observer.observe(counter);

});

// Reveal Animation

const reveals = document.querySelectorAll(
".feature-card,.course-card,.result-card,.faculty-card,.testimonial-card,.faq-box"
);

const reveal = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

reveals.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(60px)";
card.style.transition=".8s";

reveal.observe(card);

});

// Active Navigation

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#" + current){

link.classList.add("active");

}

});

});

// Back To Top Button

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.cursor="pointer";
topBtn.style.background="#D4AF37";
topBtn.style.color="#111";
topBtn.style.fontSize="22px";
topBtn.style.display="none";
topBtn.style.transition=".4s";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Button Hover Effect

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0)";

});

});

console.log("Judiciary Gold Premium Website Loaded Successfully");