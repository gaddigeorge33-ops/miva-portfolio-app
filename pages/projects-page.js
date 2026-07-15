// starter jsconst buttons=document.querySelectorAll(".filter-btn");

const cards=document.querySelectorAll(".project-card");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

document.querySelector(".filter-btn.active").classList.remove("active");

button.classList.add("active");

const filter=button.dataset.filter;

cards.forEach(card=>{

if(filter==="all"){

card.classList.remove("hide");

}

else if(card.classList.contains(filter)){

card.classList.remove("hide");

}

else{

card.classList.add("hide");

}

});

});

});

// Card animation

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition=".6s";

observer.observe(card);

});