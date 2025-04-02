const gameContainer = document.querySelector('.game-container');
const monkey = document.getElementById('monkey');
const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('highScore');
const startButton = document.getElementById('start');

let isPlaying = false;
let score = 0;
let highScore = 0;
let platforms = [];
let bananas = [];
let monkeyPos = { x: 50, y: 100 };
let velocity = { x: 0, y: 0 };
let isJumping = false;
let gameLoop;

const GRAVITY = 0.5;
const JUMP_FORCE = -12;
const MONKEY_SIZE = 40;
const PLATFORM_WIDTH = 80;
const PLATFORM_HEIGHT = 15;

function createPlatform(x, y) {
    const platform = document.createElement('div');
    platform.className = 'platform';
    platform.style.left = x + 'px';
    platform.style.bottom = y + 'px';
    gameContainer.appendChild(platform);
    platforms.push({ element: platform, x, y });
}

function createBanana(x, y) {
    const banana = document.createElement('div');
    banana.className = 'banana';
    banana.textContent = '🍌';
    banana.style.left = x + 'px';
    banana.style.bottom = y + 'px';
    gameContainer.appendChild(banana);
    bananas.push({ element: banana, x, y });
}

function generatePlatforms() {
    // Create initial platform
    createPlatform(30, 50);
    
    // Generate random platforms
    for (let i = 0; i < 5; i++) {
        const x = Math.random() * (gameContainer.offsetWidth - PLATFORM_WIDTH);
        const y = 100 + i * 100;
        createPlatform(x, y);
        
        // 50% chance to add banana above platform
        if (Math.random() > 0.5) {
            createBanana(x + PLATFORM_WIDTH/2, y + 50);
        }
    }
}

function handleKeyPress(e) {
    if (!isPlaying) return;
    
    if (e.code === 'Space' && !isJumping) {
        velocity.y = JUMP_FORCE;
        isJumping = true;
        monkey.classList.add('jumping');
        setTimeout(() => monkey.classList.remove('jumping'), 500);
    }
}

function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

function updateGame() {
    if (!isPlaying) return;

    // Apply gravity
    velocity.y += GRAVITY;
    monkeyPos.y -= velocity.y;
    monkeyPos.x += velocity.x;

    // Check platform collisions
    if (velocity.y > 0) {
        platforms.forEach(platform => {
            if (monkeyPos.x + MONKEY_SIZE > platform.x && 
                monkeyPos.x < platform.x + PLATFORM_WIDTH &&
                monkeyPos.y < platform.y + PLATFORM_HEIGHT &&
                monkeyPos.y > platform.y) {
                velocity.y = 0;
                monkeyPos.y = platform.y + PLATFORM_HEIGHT;
                isJumping = false;
            }
        });
    }

    // Check banana collisions
    bananas.forEach((banana, index) => {
        if (Math.abs(monkeyPos.x - banana.x) < 30 && 
            Math.abs(monkeyPos.y - banana.y) < 30) {
            banana.element.classList.add('collecting');
            setTimeout(() => {
                gameContainer.removeChild(banana.element);
                bananas.splice(index, 1);
            }, 300);
            score += 10;
            scoreDisplay.textContent = score;
            if (score > highScore) {
                highScore = score;
                highScoreDisplay.textContent = highScore;
            }
        }
    });

    // Check game boundaries
    if (monkeyPos.x < 0) monkeyPos.x = 0;
    if (monkeyPos.x > gameContainer.offsetWidth - MONKEY_SIZE) {
        monkeyPos.x = gameContainer.offsetWidth - MONKEY_SIZE;
    }

    // Game over if monkey falls
    if (monkeyPos.y < 0) {
        endGame();
    }

    // Update monkey position
    monkey.style.left = monkeyPos.x + 'px';
    monkey.style.bottom = monkeyPos.y + 'px';

    requestAnimationFrame(updateGame);
}

function handleMovement(e) {
    if (!isPlaying) return;

    if (e.key === 'ArrowLeft') {
        velocity.x = -5;
        monkey.style.transform = 'scaleX(-1)';
    } else if (e.key === 'ArrowRight') {
        velocity.x = 5;
        monkey.style.transform = 'scaleX(1)';
    }
}

function handleMovementStop(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        velocity.x = 0;
    }
}

function startGame() {
    // Clear previous game
    platforms.forEach(platform => gameContainer.removeChild(platform.element));
    bananas.forEach(banana => gameContainer.removeChild(banana.element));
    platforms = [];
    bananas = [];
    
    // Reset game state
    score = 0;
    scoreDisplay.textContent = score;
    monkeyPos = { x: 50, y: 100 };
    velocity = { x: 0, y: 0 };
    isJumping = false;
    isPlaying = true;
    
    // Setup new game
    generatePlatforms();
    monkey.style.left = monkeyPos.x + 'px';
    monkey.style.bottom = monkeyPos.y + 'px';
    startButton.disabled = true;
    
    requestAnimationFrame(updateGame);
}

function endGame() {
    isPlaying = false;
    startButton.disabled = false;
    alert(`Game Over! You collected ${score} bananas! 🍌`);
}

document.addEventListener('keydown', handleKeyPress);
document.addEventListener('keydown', handleMovement);
document.addEventListener('keyup', handleMovementStop);
startButton.addEventListener('click', startGame);