document.addEventListener("DOMContentLoaded", function() {
  fetch('../misc/header.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('header-placeholder').innerHTML = data;
    });
});

const textDisplay = document.getElementById('text-display');
const tenbutton = document.getElementById('ten-btn');
const hundredbutton = document.getElementById('hundred-btn');
const tenthousandbutton = document.getElementById('tenthousand-btn');
const millionbutton = document.getElementById('million-btn');
const highbutton = document.getElementById('high-btn');
const lowbutton = document.getElementById('low-btn');
const continuebutton = document.getElementById('continue-btn');
const restartbutton = document.getElementById('restart-btn');
const menubutton = document.getElementById('menu-btn');
let rangeMin = 1;
let rangeMax = 0;
let currNum = 0;
let nextNum = 0;
let strikes = 0;
let points = 0;

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getNext(curr){
    loop = true;
    while (loop){
        randNum = getRandomInt(rangeMin, rangeMax);
        if (curr != randNum) {
            loop = false;
            return randNum;
        }
    }
}

function startGame() {
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('game-over').setAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    document.getElementById('choices').removeAttribute("class", "collapse");
    document.getElementById('continue-btn').setAttribute("class", "collapse");
    textDisplay.style.color = "black";
    textDisplay.textContent = "Choose:";
    strikes = 0;
    points = 0;
    strikeDisplay = '';
    for (let i = 0; i < strikes; i++) {
        strikeDisplay += '<i class="bi bi-x-octagon fs-1 me-1"></i>';
    }
    for (let i = 0; i < 3 - strikes; i++) {
        strikeDisplay += '<i class="bi bi-octagon fs-1 me-1"></i>';
    }
    document.getElementById('strikes').innerHTML = strikeDisplay;
    document.getElementById('points').innerHTML = points;
    currNum = getRandomInt(rangeMin, rangeMax);
    document.getElementById('curr-num').innerHTML = currNum.toLocaleString("en-US");
    document.getElementById('next-num').innerHTML = "?";
}

function guess(playGuess) {
    document.getElementById('choices').setAttribute("class", "collapse");
    nextNum = getNext();
    document.getElementById('next-num').innerHTML = nextNum.toLocaleString("en-US");

    if (playGuess == "high"){
        if (currNum < nextNum){
            textDisplay.textContent = "Correct Guess!";
            points++;
        } else {
            textDisplay.textContent = "Incorrect Guess...";
            strikes++;
        }
    } else if (playGuess == "low") {
        if (currNum > nextNum){
            textDisplay.textContent = "Correct Guess!";
            points++;
        } else {
            textDisplay.textContent = "Incorrect Guess...";
            strikes++;
        }
    }

    strikeDisplay = '';
    for (let i = 0; i < strikes; i++) {
        strikeDisplay += '<i class="bi bi-x-octagon fs-1 me-1"></i>';
    }
    for (let i = 0; i < 3 - strikes; i++) {
        strikeDisplay += '<i class="bi bi-octagon fs-1 me-1"></i>';
    }
    document.getElementById('strikes').innerHTML = strikeDisplay;
    document.getElementById('points').innerHTML = points;

    if (strikes == 3) {
        textDisplay.style.color = "red";
        textDisplay.textContent = "GAME OVER!";
        document.getElementById('game-over').removeAttribute("class", "collapse");
    } else {
        document.getElementById('continue-btn').removeAttribute("class", "collapse");
    }
}

tenbutton.addEventListener('click', () => {
    rangeMax = 10;
    startGame();
});
hundredbutton.addEventListener('click', () => {
    rangeMax = 100;
    startGame();
});
tenthousandbutton.addEventListener('click', () => {
    rangeMax = 10000;
    startGame();
});
millionbutton.addEventListener('click', () => {
    rangeMax = 1000000;
    startGame();
});

highbutton.addEventListener('click', () => {
    guess("high");
});
lowbutton.addEventListener('click', () => {
    guess("low");
});

continuebutton.addEventListener('click', () => {
    document.getElementById('choices').removeAttribute("class", "collapse");
    document.getElementById('continue-btn').setAttribute("class", "collapse");
    currNum = nextNum;
    document.getElementById('curr-num').innerHTML = currNum.toLocaleString("en-US");
    document.getElementById('next-num').innerHTML = "?";
    textDisplay.textContent = "Choose:";
});

menubutton.addEventListener('click', () => {
    document.getElementById('page').removeAttribute("class", "collapse");
    document.getElementById('game').setAttribute("class", "collapse");
});

restartbutton.addEventListener('click', () => {
    document.getElementById('game-over').setAttribute("class", "collapse");
    //if (highscore < points){
    //    highscore = points;
    //}
    //document.getElementById('highscore').innerHTML = highscore;
    document.getElementById('choices').removeAttribute("class", "collapse");
    document.getElementById('continue-btn').setAttribute("class", "collapse");
    startGame();
});