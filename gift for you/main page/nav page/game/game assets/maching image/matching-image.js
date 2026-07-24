const board = document.querySelector(".game-board");
const cards = [...document.querySelectorAll(".card")];
const restartBtn = document.getElementById("restart");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

// Shuffle cards
function shuffleCards(){

    const shuffled = [...cards].sort(() => Math.random() - 0.5);

    shuffled.forEach(card => {
        board.appendChild(card);
    });

}

shuffleCards();

// Card Click
cards.forEach(card => {

    card.addEventListener("click", flipCard);

});

function flipCard(){

    if(lockBoard) return;

    if(this === firstCard) return;

    if(this.classList.contains("matched")) return;

    this.classList.add("flip");

    if(!firstCard){

        firstCard = this;
        return;

    }

    secondCard = this;

    checkMatch();

}

// Check Match
function checkMatch(){

    lockBoard = true;

    const isMatch =
        firstCard.dataset.card === secondCard.dataset.card;

    if(isMatch){

        disableCards();

    }else{

        unflipCards();

    }

}

// Match
function disableCards(){

    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    matchedPairs++;

    resetTurn();

    if(matchedPairs === 8){

        setTimeout(()=>{

            alert("🎉 Congratulations!\nYou matched every memory! ❤️");

        },500);

    }

}

// No Match
function unflipCards(){

    setTimeout(()=>{

        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");

        resetTurn();

    },900);

}

// Reset
function resetTurn(){

    firstCard = null;
    secondCard = null;
    lockBoard = false;

}

// Restart

restartBtn.addEventListener("click",()=>{

    matchedPairs = 0;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    cards.forEach(card=>{

        card.classList.remove("flip");
        card.classList.remove("matched");

    });

    setTimeout(shuffleCards,300);

});