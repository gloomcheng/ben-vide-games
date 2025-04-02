const cards = document.querySelectorAll('.card');
const matchesDisplay = document.getElementById('matches');
const restartButton = document.getElementById('restart');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matches = 0;

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flipped');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    const isMatch = firstCard.dataset.card === secondCard.dataset.card;

    if (isMatch) {
        matches++;
        matchesDisplay.textContent = matches;
        disableCards();
        if (matches === 4) {
            setTimeout(() => {
                alert('Congratulations! You won! 🎉');
            }, 500);
        }
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    resetBoard();
}

function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function shuffle() {
    cards.forEach(card => {
        let randomPos = Math.floor(Math.random() * 8);
        card.style.order = randomPos;
    });
}

function restartGame() {
    matches = 0;
    matchesDisplay.textContent = matches;
    cards.forEach(card => {
        card.classList.remove('flipped', 'matched');
        card.addEventListener('click', flipCard);
    });
    shuffle();
}

cards.forEach(card => card.addEventListener('click', flipCard));
restartButton.addEventListener('click', restartGame);

// Initial shuffle
shuffle();