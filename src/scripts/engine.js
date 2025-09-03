const emojis = [
    "🐶",
    "🐶",
    "🐱",
    "🐱", 
    "🦊",
    "🦊",
    "🐻",
    "🐻",    
    "🐯",
    "🐯", 
    "🦁",
    "🦁", 
    "🐮",
    "🐮",
    "🐷",
    "🐷" 
];

let openCards = [];
let canPlay = false;

let shuffleEmojis = emojis.sort(() => (Math.random() > 0.5 ? 2 : -1));

for(let i = 0; i < emojis.length; i++){
    let box = document.createElement("div");
    box.className = "item boxOpen"; // todas abertas no início
    box.innerHTML = shuffleEmojis[i];
    box.onclick = handleClick;
    document.querySelector(".game")
    .appendChild(box);
}

// Cronômetro de memorização
setTimeout(() => {
    document.querySelectorAll(".item").forEach(box => {
        box.classList.remove("boxOpen");
    });
    canPlay = true;
    // Tocar áudio após 10 segundos
    const audio = document.getElementById("game-audio");
    if (audio) audio.play();
}, 10000);

function handleClick(){
if (!canPlay) return; // só pode jogar após os 10s
if (openCards.length < 2) {
    this.classList.add("boxOpen");
    openCards.push(this);
}
    if (openCards.length == 2) {
    setTimeout(checkMatch, 500);
}

console.log(openCards);

}


function checkMatch() {
if (openCards[0].innerHTML === openCards[1].innerHTML) {
    openCards[0].classList.add("boxMatch");
    openCards[1].classList.add("boxMatch");
    openCards = [];
  } else {
    openCards[0].classList.remove("boxOpen");
    openCards[1].classList.remove("boxOpen");
    openCards = [];
    }
  if (document.querySelectorAll(".boxMatch").length === emojis.length) {
    setTimeout(() => {
      alert("Congratulations! You've matched all the cards!");
      location.reload();
    }, 500);
  }

}