const heartContainer =
document.getElementById("hearts");


function createHeart(){

    const heart =
    document.createElement("div");


    heart.className="heart";


    const hearts=[
        "❤️",
        "💖",
        "💕",
        "💗",
        "🌸"
    ];


    heart.innerHTML =
    hearts[
    Math.floor(Math.random()*hearts.length)
    ];



    heart.style.left =
    Math.random()*100+"vw";


    heart.style.fontSize =
    (15+Math.random()*35)+"px";


    heart.style.animationDuration =
    (5+Math.random()*8)+"s";


    heart.style.opacity =
    Math.random();



    heartContainer.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },10000);

}



setInterval(createHeart,300);





// Add click effect on cards

const cards =
document.querySelectorAll(".card");


cards.forEach(card=>{


    card.addEventListener(
    "click",
    ()=>{


        card.style.transform=
        "scale(1.08)";


        setTimeout(()=>{

            card.style.transform=
            "scale(1)";

        },300);


    });


});





// When reaching reason 100

window.addEventListener(
"scroll",
()=>{


let lastCard =
cards[cards.length-1];


let position =
lastCard.getBoundingClientRect();


if(position.top < window.innerHeight){

    document.body.style.animation=
    "glow 2s infinite";

}


});