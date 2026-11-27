const textDisplay = document.getElementById('text-display');
const drawDisplay = document.getElementById('draw-text');
const babybutton = document.getElementById('baby-btn');
const avebutton = document.getElementById('ave-btn');
const probutton = document.getElementById('pro-btn');
const flashbutton = document.getElementById('flash-btn');
const pvpbutton = document.getElementById('pvp-btn');
const restartbutton = document.getElementById('restart-btn');
const p1duelbutton = document.getElementById('p1-duel-btn');
const p2duelbutton = document.getElementById('p2-duel-btn');
const p1trigger = document.getElementById('p1-trigger');
const p2trigger = document.getElementById('p2-trigger');
let p1_hearts = 0;
let p2_hearts = 0;
let time = 0;
let countDown = null;
let p1ready = false;
let p2ready = false;
let mult = false;
let botTime = 0;
let botMin = 0;
let botMax = 0;
let p2 = "Computer";

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.addEventListener("keydown", function(event) {
    console.log("Key pressed:", event.key);
    if (p1ready && p2ready) {
        if (event.key === " ") {
            p1Shoot();
        } else if (event.key === "Enter") {
            p2Shoot();
        }
    }
});

startGame = () => {
    p1_hearts = 3;
    p2_hearts = 3;
    heartsDisplay = '';
    for (let i = 0; i < p1_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heart-fill fs-1 me-1"></i>';
    }
    for (let i = 0; i < 3 - p1_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heartbreak fs-1 me-1"></i>';
    }
    document.getElementById('p1_hearts').innerHTML = heartsDisplay;
    heartsDisplay = '';
    for (let i = 0; i < p2_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heart-fill fs-1 me-1"></i>';
    }
    for (let i = 0; i < 3 - p2_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heartbreak fs-1 me-1"></i>';
    }
    document.getElementById('p2_hearts').innerHTML = heartsDisplay;

    document.getElementById('p1-duel-btn').removeAttribute("class", "collapse");
    
    if (mult == false) {
        document.getElementById('p2').innerHTML = "COMPUTER";
        p2ready = true;
    } else if (mult == true) { 
        document.getElementById('p2').innerHTML = "PLAYER 2";
        document.getElementById('p2-duel-btn').removeAttribute("class", "collapse");
    }
};

checkWin = () => {
    heartsDisplay = '';
    for (let i = 0; i < p1_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heart-fill fs-1 me-1"></i>';
    }
    for (let i = 0; i < 3 - p1_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heartbreak fs-1 me-1"></i>';
    }
    document.getElementById('p1_hearts').innerHTML = heartsDisplay;
    heartsDisplay = '';
    for (let i = 0; i < p2_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heart-fill fs-1 me-1"></i>';
    }
    for (let i = 0; i < 3 - p2_hearts; i++) {
        heartsDisplay += '<i class="bi bi-heartbreak fs-1 me-1"></i>';
    }
    document.getElementById('p2_hearts').innerHTML = heartsDisplay;

    if (p1_hearts == 0) {
        textDisplay.textContent = p2+" wins!!!";
        document.getElementById('restart-btn').removeAttribute("class", "collapse");
    } else if (p2_hearts == 0) {
        textDisplay.textContent = "Player 1 wins!!!";
        document.getElementById('restart-btn').removeAttribute("class", "collapse");
    } else { nextRound(); }
}

nextRound = () => {
    p1ready = false;
    p1duelbutton.textContent = "DUEL";
    document.getElementById('p1-duel-btn').removeAttribute("class", "collapse");
    document.getElementById('p1-duel-btn').setAttribute("class", "btn-primary");
    document.getElementById('p1-duel-btn').removeAttribute("class", "btn-secondary");
    
    if (mult == false) {
        p2ready = true;
    } else if (mult == true) { 
        p1ready = false;
        p2duelbutton.textContent = "DUEL";
        document.getElementById('p2-duel-btn').removeAttribute("class", "collapse");
        document.getElementById('p2-duel-btn').setAttribute("class", "btn-primary");
        document.getElementById('p2-duel-btn').removeAttribute("class", "btn-secondary");
    }
};

stopCountDown = () => {
    clearInterval(countDown);
    countDown = null;
}

startCountDown = () => {
    countDown = setInterval(() => {
        time--;
        if (time == 0){
            drawDisplay.textContent = "DRAW!!";
        } else if (mult == false && botTime == time) {
            p2Shoot();
        }
    }, 1);
}

document.addEventListener("DOMContentLoaded", function() {
  fetch('../misc/header.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('header-placeholder').innerHTML = data;
    });
});

babybutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -500;
    botMax = -200;
    mult = false;
    p2 = "Computer";
    startGame();
});
avebutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -250;
    botMax = -150;
    mult = false;
    p2 = "Computer";
    startGame();
});
probutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -200;
    botMax = -100;
    mult = false;
    p2 = "Computer";
    startGame();
});
flashbutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -150;
    botMax = 0;
    mult = false;
    p2 = "Computer";
    startGame();
});

pvpbutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    mult = true;
    p2 = "Player 2";
    startGame();
});

restartbutton.addEventListener('click', () => {
    document.getElementById('restart-btn').setAttribute("class", "collapse");
    textDisplay.textContent = "Each player must toggle the \"DUEL\" button to start the round.";
    startGame();
});

continuebutton.addEventListener('click', () => {
    document.getElementById('hand-choices').removeAttribute("class", "collapse");
    document.getElementById('continue').setAttribute("class", "collapse");
    document.getElementById('player_rock').setAttribute("class", "collapse");
    document.getElementById('player_paper').setAttribute("class", "collapse");
    document.getElementById('player_scissors').setAttribute("class", "collapse");
    document.getElementById('com_rock').setAttribute("class", "collapse");
    document.getElementById('com_paper').setAttribute("class", "collapse");
    document.getElementById('com_scissors').setAttribute("class", "collapse");

    textDisplay.textContent = "Each player must toggle the \"DUEL\" button to start the round.";
});

p1duelbutton.addEventListener('click', () => {
    if (p1ready == false) {
        p1ready = true;
        document.getElementById('p1-duel-btn').removeAttribute("class", "btn-primary");
        document.getElementById('p1-duel-btn').setAttribute("class", "btn-secondary");
        p1duelbutton.textContent = "Ready";
        duelStart();
    } else if (p1ready == true) {
        p1ready = false;
        document.getElementById('p1-duel-btn').setAttribute("class", "btn-primary");
        document.getElementById('p1-duel-btn').removeAttribute("class", "btn-secondary");
        p1duelbutton.textContent = "DUEL";
    } 
});

p2duelbutton.addEventListener('click', () => {
    if (p2ready == false) {
        p2ready = true;
        document.getElementById('p2-duel-btn').removeAttribute("class", "btn-primary");
        document.getElementById('p2-duel-btn').setAttribute("class", "btn-secondary");
        p2duelbutton.textContent = "Ready";
        duelStart();
    } else if (p2ready == true) {
        p2ready = false;
        document.getElementById('p2-duel-btn').setAttribute("class", "btn-primary");
        document.getElementById('p2-duel-btn').removeAttribute("class", "btn-secondary");
        p2duelbutton.textContent = "DUEL";
    }
});

duelStart = () => {
    if (p1ready && p2ready) {
        document.getElementById('p1-duel-btn').setAttribute("class", "collapse");
        document.getElementById('p2-duel-btn').setAttribute("class", "collapse");
        document.getElementById('p1-trigger').removeAttribute("class", "collapse");
        textDisplay.textContent = "";
        drawDisplay.textContent = "Ready...";
        time = getRandomInt(1000, 2000);
        if (mult == false) {
            botTime = getRandomInt(botMin, botMax);
        } else if (mult == true) {
            document.getElementById('p2-trigger').removeAttribute("class", "collapse");
        }
        startCountDown();
    }
}

p1trigger.addEventListener('click', () => {
    p1Shoot();
});

p2trigger.addEventListener('click', () => {
    p2Shoot();
});

function p1Shoot () {
    stopCountDown();
    drawDisplay.textContent = "";
    document.getElementById('p1-trigger').setAttribute("class", "collapse");
    document.getElementById('p2-trigger').setAttribute("class", "collapse");
    p1ready = false;
    p2ready = false;
    if (time <= 0) {
        p2_hearts -= 1;
        textDisplay.textContent = p2+" got hit!";
    } else {
        textDisplay.textContent = "Player 1 pulled the trigger too early.";
    }
    checkWin();
}

function p2Shoot () {
    stopCountDown();
    drawDisplay.textContent = "";
    document.getElementById('p1-trigger').setAttribute("class", "collapse");
    document.getElementById('p2-trigger').setAttribute("class", "collapse");
    p1ready = false;
    p2ready = false;
    if (time <= 0) {
        p1_hearts -= 1;
        textDisplay.textContent = "Player 1 got hit!";
    } else {
        textDisplay.textContent = p2+" pulled the trigger too early.";
    }
    checkWin();
}