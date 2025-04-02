const holes = document.querySelectorAll('.hole');
const moles = document.querySelectorAll('.mole');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startButton = document.getElementById('start');

let score = 0;
let timeLeft = 30;
let gameTimer;
let moleTimer;
let isPlaying = false;

function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

function randomHole(holes) {
    const index = Math.floor(Math.random() * holes.length);
    const hole = holes[index];
    
    if (hole.classList.contains('up')) {
        return randomHole(holes);
    }
    
    return hole;
}

function peep() {
    const time = randomTime(600, 1200);
    const hole = randomHole(holes);
    hole.classList.add('up');
    
    setTimeout(() => {
        hole.classList.remove('up');
        if (isPlaying) peep();
    }, time);
}

function startGame() {
    score = 0;
    timeLeft = 30;
    isPlaying = true;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    startButton.disabled = true;
    
    gameTimer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
    
    peep();
}

function endGame() {
    isPlaying = false;
    clearInterval(gameTimer);
    holes.forEach(hole => hole.classList.remove('up'));
    startButton.disabled = false;
    alert(`Game Over! Your score is ${score}! 🎉`);
}

function bonk(e) {
    if (!isPlaying) return;
    
    if (this.parentNode.classList.contains('up')) {
        score++;
        this.parentNode.classList.remove('up');
        scoreDisplay.textContent = score;
        
        // Animation effect
        this.classList.add('bonked');
        setTimeout(() => this.classList.remove('bonked'), 100);
    }
}

moles.forEach(mole => mole.addEventListener('click', bonk));
startButton.addEventListener('click', startGame);