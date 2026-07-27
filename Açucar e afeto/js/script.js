const botao = document.getElementById("menu-mobile");
const menu = document.querySelector("nav");

botao.addEventListener("click", () => {

    if(menu.style.display === "block"){

        menu.style.display = "none";

    }else{

        menu.style.display = "block";

    }

});

// animação ao rolar

const elementos = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

elementos.forEach(card=>{

const topo = card.getBoundingClientRect().top;

if(topo < window.innerHeight-100){

card.style.opacity="1";

card.style.transform="translateY(0)";

}

});

});

elementos.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition=".8s";

});