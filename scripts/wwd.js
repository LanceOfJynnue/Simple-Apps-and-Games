document.addEventListener("DOMContentLoaded", function() {
  fetch('../misc/header.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('header-placeholder').innerHTML = data;
    });
});

const gunShot = new Audio('../sounds/gunshot.mp3');
const ready = new Audio('../sounds/ready.mp3');
const notready = new Audio('../sounds/notready.wav');
const gamestartSFX = new Audio('../sounds/gamestart.wav');
const drawSFX = new Audio('../sounds/draw.wav');
const textDisplay = document.getElementById('text-display');
const drawDisplay = document.getElementById('draw-text');
const babybutton = document.getElementById('baby-btn');
const avebutton = document.getElementById('ave-btn');
const probutton = document.getElementById('pro-btn');
const flashbutton = document.getElementById('flash-btn');
const pvpbutton = document.getElementById('pvp-btn');
const restartbutton = document.getElementById('restart-btn');
const menubutton = document.getElementById('menu-btn');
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
let gameStart = false;

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.addEventListener("keydown", function(event) {
    console.log("Key pressed:", event.key);
    if (gameStart) {
        if (p1ready && p2ready) {
            if (event.key === " ") {
                p1Shoot();
            } else if (event.key === "Enter") {
                p2Shoot();
            }
        } else {
            if (event.key === " ") {
                p1duel();
            } else if (event.key === "Enter") {
                p2duel();
            }
        }
    }
    
});

startGame = () => {
    document.getElementById('game-over').setAttribute("class", "collapse");
    textDisplay.style.color = "black";
    gameStart = true;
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
        document.getElementById('p2-trigger').setAttribute("class", "collapse");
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
        gameStart = false;
        textDisplay.textContent = p2+" wins!!!";
        document.getElementById('game-over').removeAttribute("class", "collapse");
    } else if (p2_hearts == 0) {
        gameStart = false;
        textDisplay.textContent = "Player 1 wins!!!";
        document.getElementById('game-over').removeAttribute("class", "collapse");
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
            drawDisplay.style.color = "red";
            drawDisplay.textContent = "DRAW!!";
            drawSFX.currentTime = 0;
            drawSFX.play();
        } else if (mult == false && botTime == time) {
            p2Shoot();
            gunShot.currentTime = 0;
            gunShot.play();
        }
    }, 1);
}

babybutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -300;
    botMax = -200;
    mult = false;
    p2 = "Computer";
    startGame();
});
avebutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -200;
    botMax = -100;
    mult = false;
    p2 = "Computer";
    startGame();
});
probutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -150;
    botMax = -50;
    mult = false;
    p2 = "Computer";
    startGame();
});
flashbutton.addEventListener('click', () => {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    botMin = -80;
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
    textDisplay.textContent = "Each player must toggle the \"DUEL\" button to start the round.";
    startGame();
});

menubutton.addEventListener('click', () => {
    document.getElementById('page').removeAttribute("class", "collapse");
    document.getElementById('game').setAttribute("class", "collapse");
});

p1duelbutton.addEventListener('click', () => {
    p1duel();
});

p2duelbutton.addEventListener('click', () => {
    p2duel();
});

function p1duel () {
    if (p1ready == false) {
        p1ready = true;
        document.getElementById('p1-duel-btn').removeAttribute("class", "btn-primary");
        document.getElementById('p1-duel-btn').setAttribute("class", "btn-secondary");
        p1duelbutton.textContent = "Ready";
        ready.currentTime = 0;
        ready.play();
        duelStart();
    } else if (p1ready == true) {
        p1ready = false;
        document.getElementById('p1-duel-btn').setAttribute("class", "btn-primary");
        document.getElementById('p1-duel-btn').removeAttribute("class", "btn-secondary");
        p1duelbutton.textContent = "DUEL";
        notready.currentTime = 0;
        notready.play();
    }
}

function p2duel () {
    if (p2ready == false) {
        p2ready = true;
        document.getElementById('p2-duel-btn').removeAttribute("class", "btn-primary");
        document.getElementById('p2-duel-btn').setAttribute("class", "btn-secondary");
        p2duelbutton.textContent = "Ready";
        ready.currentTime = 0;
        ready.play();
        duelStart();
    } else if (p2ready == true) {
        p2ready = false;
        document.getElementById('p2-duel-btn').setAttribute("class", "btn-primary");
        document.getElementById('p2-duel-btn').removeAttribute("class", "btn-secondary");
        p2duelbutton.textContent = "DUEL";
        notready.currentTime = 0;
        notready.play();
    }
}

duelStart = () => {
    if (p1ready && p2ready) {
        document.getElementById('p1-duel-btn').setAttribute("class", "collapse");
        document.getElementById('p2-duel-btn').setAttribute("class", "collapse");
        document.getElementById('p1-trigger').removeAttribute("class", "collapse");
        textDisplay.textContent = "";
        drawDisplay.style.color = "black";
        drawDisplay.textContent = "Ready...";
        gamestartSFX.currentTime = 0;
        gamestartSFX.play();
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
        gunShot.currentTime = 0;
        gunShot.play();
        textDisplay.textContent = p2+" got hit!";
    } else {
        textDisplay.style.color = "red";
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
        gunShot.currentTime = 0;
        gunShot.play();
        textDisplay.textContent = "Player 1 got hit!";
    } else {
        textDisplay.style.color = "red";
        textDisplay.textContent = p2+" pulled the trigger too early.";
    }
    checkWin();
}