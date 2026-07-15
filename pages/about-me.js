// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

const currentPage = window.location.pathname.split("/").pop();

const links = document.querySelectorAll(".navbar a");

links.forEach(link => {

    if(link.getAttribute("href") === currentPage){

        link.classList.add("active");

    }

});

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
".card, .skill-card, .interest, blockquote"
);

const reveal = () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// RANDOM CYBERSECURITY QUOTES
// ===============================

const quotes = [

"Security is a journey, not a destination.",

"The best defense begins with knowledge.",

"Every vulnerability is an opportunity to learn.",

"Think like a hacker. Defend like a professional.",

"Cybersecurity protects more than data—it protects trust.",

"Stay curious. Stay secure."

];

const quote = document.querySelector("blockquote");

if(quote){

    const random = Math.floor(Math.random() * quotes.length);

    quote.textContent = `"${quotes[random]}"`;

}

// ===============================
// SMOOTH CARD HOVER EFFECT
// ===============================

const cards = document.querySelectorAll(".card, .skill-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});

// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
"🛡️ Welcome to Gaddi George's Cybersecurity Portfolio"
);