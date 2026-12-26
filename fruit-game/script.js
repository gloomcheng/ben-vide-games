const gameContainer = document.querySelector('.game-container');
const basket = document.getElementById('basket');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const startButton = document.getElementById('start');

let score = 0;
let lives = 3;
let isPlaying = false;
let gameLoop;
let basketPosition = 175; // Half of game width (400/2) minus half of basket width
const fruits = ['apple', 'banana-icon', 'orange', 'grape', 'strawberry'];

function createFruit() {
    const fruit = document.createElement('div');
    fruit.className = 'fruit ' + fruits[Math.floor(Math.random() * fruits.length)];
    fruit.style.left = Math.random() * (gameContainer.offsetWidth - 38) + 'px';
    gameContainer.appendChild(fruit);

    const animation = fruit.animate([
        { top: '-50px' },
        { top: '500px' }
    ], {
        duration: 3000,
        easing: 'linear'
    });

    animation.onfinish = () => {
        if (gameContainer.contains(fruit)) {
            gameContainer.removeChild(fruit);
            if (isPlaying) {
                lives--;
                updateLives();
                if (lives <= 0) {
                    endGame();
                }
            }
        }
    };

    checkCollision(fruit);
}

function checkCollision(fruit) {
    const check = setInterval(() => {
        if (!isPlaying) {
            clearInterval(check);
            return;
        }

        const fruitRect = fruit.getBoundingClientRect();
        const basketRect = basket.getBoundingClientRect();

        if (fruitRect.bottom >= basketRect.top &&
            fruitRect.right >= basketRect.left &&
            fruitRect.left <= basketRect.right) {
            
            score += 10;
            scoreDisplay.textContent = score;
            gameContainer.removeChild(fruit);
            clearInterval(check);
            
            // Catch animation
            basket.classList.add('catch-animation');
            setTimeout(() => basket.classList.remove('catch-animation'), 300);
        }
    }, 50);
}

function updateLives() {
    livesDisplay.innerHTML = '<i class="pix heart"></i>'.repeat(Math.max(0, lives));
}

function moveBasket(direction) {
    if (direction === 'left') {
        basketPosition = Math.max(0, basketPosition - 20);
    } else {
        basketPosition = Math.min(350, basketPosition + 20);
    }
    basket.style.left = basketPosition + 'px';
}

function handleKeyPress(e) {
    if (!isPlaying) return;
    
    if (e.key === 'ArrowLeft') {
        moveBasket('left');
    } else if (e.key === 'ArrowRight') {
        moveBasket('right');
    }
}

function startGame() {
    score = 0;
    lives = 3;
    isPlaying = true;
    scoreDisplay.textContent = score;
    updateLives();
    startButton.disabled = true;

    // Remove any existing fruits
    document.querySelectorAll('.fruit').forEach(fruit => {
        gameContainer.removeChild(fruit);
    });

    // Start dropping fruits
    gameLoop = setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance to create a fruit each interval
            createFruit();
        }
    }, 1000);
}

function endGame() {
    isPlaying = false;
    clearInterval(gameLoop);
    alert(`Game Over! Your score: ${score}`);
    startButton.disabled = false;
}

document.addEventListener('keydown', handleKeyPress);
startButton.addEventListener('click', startGame);