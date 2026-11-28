const textDisplay = document.getElementById('text-display');
let time = 0;
let countDown = null;

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.addEventListener("keydown", function(event) {
    stopCountDown();
    console.log("Key pressed:", event.key);
    if (event.key === " ") {
        time++;
        textDisplay.textContent = time;
    }
});

document.addEventListener("keyup", function(event) {
    console.log("Stopped Holding Key:", event.key);
    startCountDown();
});

stopCountDown = () => {
    clearInterval(countDown);
    countDown = null;
}

startCountDown = () => {
    countDown = setInterval(() => {
        time--;
        textDisplay.textContent = time;
        if (time == 0){
            stopCountDown();
        }
    }, 50);
}