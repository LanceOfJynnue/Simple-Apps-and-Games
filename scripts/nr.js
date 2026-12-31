document.addEventListener("DOMContentLoaded", function() {
  fetch('../misc/header.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('header-placeholder').innerHTML = data;
    });
});

const textDisplay = document.getElementById('text-display');
const restartbutton = document.getElementById('restart-btn');
const menubutton = document.getElementById('menu-btn');
const hun = document.getElementById('hun');
const thou = document.getElementById('thou');
const tenthou = document.getElementById('tenthou');
const hunthou = document.getElementById('hunthou');
const mil = document.getElementById('mil');
const rank1 = document.getElementById('rank1');
const rank2 = document.getElementById('rank2');
const rank3 = document.getElementById('rank3');
const rank4 = document.getElementById('rank4');
const rank5 = document.getElementById('rank5');
const rank6 = document.getElementById('rank6');
const rank7 = document.getElementById('rank7');
const rank8 = document.getElementById('rank8');
const rank9 = document.getElementById('rank9');
const rank10 = document.getElementById('rank10');
let randMin = 1;
let randMax = 0;
let curNum = 0;
let prevNum = 0;
let checkNum = 0;
let boolCheck = true;
let turn = 0;
let rankings = [0,0,0,0,0,0,0,0,0,0]

function getRandomInt(rankings,min,max) {
  while(true){
    checkNum = Math.floor(Math.random() * (max - min + 1)) + min;
    if(!rankings.includes(checkNum)){
      document.getElementById('rand_num').innerHTML = checkNum.toLocaleString("en-US");
      return checkNum;
    }
  }
}

function checkRankings(curRankings){
  boolCheck = true;
  prevNum=0;
  for(i=0;i<curRankings.length;i++){
    if(curRankings[i]!=0){
      if(prevNum==0){
        prevNum=curRankings[i];
      } else {
        if(prevNum>curRankings[i]){
          boolCheck = false;
        } else {
          prevNum=curRankings[i];
        }
      }
    }
  }
  if(boolCheck){
    if(!rankings.includes(0)){
      document.getElementById('rand_num').innerHTML = "";
      textDisplay.style.color = "green";
      textDisplay.textContent = "YOU WIN!!!";
      document.getElementById('game-over').removeAttribute("class", "collapse");
    } else {
      textDisplay.textContent = "Turn "+(++turn);
      curNum = getRandomInt(rankings,randMin,randMax);
    }
  } else {
    document.getElementById('rank1').setAttribute("class", "collapse");
    document.getElementById('rank2').setAttribute("class", "collapse");
    document.getElementById('rank3').setAttribute("class", "collapse");
    document.getElementById('rank4').setAttribute("class", "collapse");
    document.getElementById('rank5').setAttribute("class", "collapse");
    document.getElementById('rank6').setAttribute("class", "collapse");
    document.getElementById('rank7').setAttribute("class", "collapse");
    document.getElementById('rank8').setAttribute("class", "collapse");
    document.getElementById('rank9').setAttribute("class", "collapse");
    document.getElementById('rank10').setAttribute("class", "collapse");
    document.getElementById('rand_num').innerHTML = "";
    textDisplay.style.color = "red";
    textDisplay.textContent = "YOU LOST...";
    document.getElementById('game-over').removeAttribute("class", "collapse");
  }
}

startGame = () => {
    curNum = 0;
    prevNum = 0;
    nextNum = 0;
    checkNum = 0;
    rankings = [0,0,0,0,0,0,0,0,0,0];
    turn = 0;
    textDisplay.style.color = "black";
    textDisplay.textContent = "Turn "+(++turn);
    document.getElementById('rank1_text').innerHTML = "";
    document.getElementById('rank2_text').innerHTML = "";
    document.getElementById('rank3_text').innerHTML = "";
    document.getElementById('rank4_text').innerHTML = "";
    document.getElementById('rank5_text').innerHTML = "";
    document.getElementById('rank6_text').innerHTML = "";
    document.getElementById('rank7_text').innerHTML = "";
    document.getElementById('rank8_text').innerHTML = "";
    document.getElementById('rank9_text').innerHTML = "";
    document.getElementById('rank10_text').innerHTML = "";
    document.getElementById('game').removeAttribute("class", "collapse");
    document.getElementById('game-over').setAttribute("class", "collapse");
    document.getElementById('page').setAttribute("class", "collapse");
    document.getElementById('rank1').removeAttribute("class", "collapse");
    document.getElementById('rank2').removeAttribute("class", "collapse");
    document.getElementById('rank3').removeAttribute("class", "collapse");
    document.getElementById('rank4').removeAttribute("class", "collapse");
    document.getElementById('rank5').removeAttribute("class", "collapse");
    document.getElementById('rank6').removeAttribute("class", "collapse");
    document.getElementById('rank7').removeAttribute("class", "collapse");
    document.getElementById('rank8').removeAttribute("class", "collapse");
    document.getElementById('rank9').removeAttribute("class", "collapse");
    document.getElementById('rank10').removeAttribute("class", "collapse");
    curNum = getRandomInt(rankings,randMin,randMax);
}

hun.addEventListener('click', () => {
    randMax = 100;
    startGame();
});
thou.addEventListener('click', () => {
    randMax = 1000;
    startGame();
});
tenthou.addEventListener('click', () => {
    randMax = 10000;
    startGame();
});
hunthou.addEventListener('click', () => {
    randMax = 100000;
    startGame();
});
mil.addEventListener('click', () => {
    randMax = 1000000;
    startGame();
});

rank1.addEventListener('click', () => {
  document.getElementById('rank1').setAttribute("class", "collapse");
  rankings[0] = curNum;
  document.getElementById('rank1_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank2.addEventListener('click', () => {
  document.getElementById('rank2').setAttribute("class", "collapse");
  rankings[1] = curNum;
  document.getElementById('rank2_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank3.addEventListener('click', () => {
  document.getElementById('rank3').setAttribute("class", "collapse");
  rankings[2] = curNum;
  document.getElementById('rank3_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank4.addEventListener('click', () => {
  document.getElementById('rank4').setAttribute("class", "collapse");
  rankings[3] = curNum;
  document.getElementById('rank4_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank5.addEventListener('click', () => {
  document.getElementById('rank5').setAttribute("class", "collapse");
  rankings[4] = curNum;
  document.getElementById('rank5_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank6.addEventListener('click', () => {
  document.getElementById('rank6').setAttribute("class", "collapse");
  rankings[5] = curNum;
  document.getElementById('rank6_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank7.addEventListener('click', () => {
  document.getElementById('rank7').setAttribute("class", "collapse");
  rankings[6] = curNum;
  document.getElementById('rank7_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank8.addEventListener('click', () => {
  document.getElementById('rank8').setAttribute("class", "collapse");
  rankings[7] = curNum;
  document.getElementById('rank8_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank9.addEventListener('click', () => {
  document.getElementById('rank9').setAttribute("class", "collapse");
  rankings[8] = curNum;
  document.getElementById('rank9_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});
rank10.addEventListener('click', () => {
  document.getElementById('rank10').setAttribute("class", "collapse");
  rankings[9] = curNum;
  document.getElementById('rank10_text').innerHTML = curNum.toLocaleString("en-US");
  checkRankings(rankings);
});

restartbutton.addEventListener('click', () => {
    startGame();
});

menubutton.addEventListener('click', () => {
    document.getElementById('page').removeAttribute("class", "collapse");
    document.getElementById('game').setAttribute("class", "collapse");
});