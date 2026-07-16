/* =========================
   MOBILE MENU
========================= */


const menuIcon = document.querySelector(".menu-icon");

const navMenu = document.querySelector(".nav-menu");



menuIcon.addEventListener("click",()=>{


    menuIcon.classList.toggle("active");


    navMenu.classList.toggle("active");


});








/* CLOSE MENU AFTER CLICK */


document.querySelectorAll(".nav-menu a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        menuIcon.classList.remove("active");


        navMenu.classList.remove("active");


    });


});









/* =========================
   SCROLL REVEAL
========================= */


const revealElements = document.querySelectorAll(
".about-text, .resume, .skill-card, .why-card, .review-card, .contact-card"
);





const revealObserver = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        entry.target.classList.add("show");


    }


});


},
{

threshold:0.15

});






revealElements.forEach(element=>{


    revealObserver.observe(element);


});
/* =========================
   LOADER
========================= */


window.addEventListener("load",()=>{


    const loader = document.querySelector(".loader");


    setTimeout(()=>{


        loader.style.display="none";


    },3500);


});









/* =========================
   HEADER SCROLL
========================= */


const header = document.querySelector("header");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        header.style.background =
        "rgba(5,8,22,.9)";


        header.style.boxShadow =
        "0 15px 40px rgba(0,0,0,.4)";


    }

    else{


        header.style.background =
        "rgba(5,8,22,.65)";


        header.style.boxShadow =
        "none";


    }


});









/* =========================
   BACK TO TOP BUTTON
========================= */


const backTop = document.createElement("button");


backTop.innerHTML="↑";


backTop.className="back-top";


document.body.appendChild(backTop);







window.addEventListener("scroll",()=>{


    if(window.scrollY > 600){


        backTop.classList.add("active");


    }

    else{


        backTop.classList.remove("active");


    }


});







backTop.addEventListener("click",()=>{


    window.scrollTo({


        top:0,


        behavior:"smooth"


    });


});
/* =========================
   3D CARD EFFECT
========================= */


const cards = document.querySelectorAll(".glass-card");



cards.forEach(card=>{


    card.addEventListener("mousemove",(e)=>{


        const box = card.getBoundingClientRect();


        const x = e.clientX - box.left;

        const y = e.clientY - box.top;



        const rotateX =
        (y - box.height / 2) / 20;



        const rotateY =
        (box.width / 2 - x) / 20;





        card.style.transform =
        `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
        `;


    });






    card.addEventListener("mouseleave",()=>{


        card.style.transform="";


    });



});









/* =========================
   MOUSE LIGHT EFFECT
========================= */


cards.forEach(card=>{


card.addEventListener("mousemove",(e)=>{


    const box = card.getBoundingClientRect();


    const x = e.clientX - box.left;

    const y = e.clientY - box.top;




    card.style.background =
    `
    radial-gradient(
    circle at ${x}px ${y}px,
    rgba(0,229,255,.18),
    rgba(255,255,255,.05)
    )
    `;



});






card.addEventListener("mouseleave",()=>{


    card.style.background="";


});



});









/* =========================
   HERO TYPING EFFECT
========================= */


const badge =
document.querySelector(".badge");



const words=[

"PREMIUM WEB DESIGNER",

"MODERN WEBSITE CREATOR",

"SEO FRIENDLY DESIGN"

];



let wordIndex=0;

let letterIndex=0;






function typeEffect(){



    if(letterIndex < words[wordIndex].length){


        badge.textContent +=
        words[wordIndex][letterIndex];


        letterIndex++;


        setTimeout(typeEffect,80);


    }

    else{


        setTimeout(()=>{


            badge.textContent="";


            letterIndex=0;


            wordIndex++;


            if(wordIndex >= words.length){

                wordIndex=0;

            }


            typeEffect();


        },1500);


    }



}







window.addEventListener("load",()=>{


    badge.textContent="";


    typeEffect();


});









/* =========================
   MOBILE PERFORMANCE
========================= */


if(window.innerWidth < 600){



    cards.forEach(card=>{


        card.style.transition=".3s";


    });



}