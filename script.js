const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

let flippedCards  = [];
let matchedPairs  = 0;
let moves         = 0;
let seconds       = 0;
let timerInterval = null;
let isLocked      = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initGame() {
    const cardValues = shuffle([...emojis, ...emojis]);

    flippedCards = [];
    matchedPairs = 0;
    moves        = 0;
    isLocked     = false;
    document.getElementById('moves').textContent = '0';

    const board = document.getElementById('game-board');
    board.innerHTML = '';

    cardValues.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = emoji;
        card.dataset.index = index;

        card.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back">${emoji}</div>
        `;

        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (isLocked)                          return;
    if (card.classList.contains('flipped')) return;
    if (card.classList.contains('matched')) return;

    if (moves === 0 && flippedCards.length === 0) {
        startTimer();
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('moves').textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.value === card2.dataset.value;

    if (isMatch) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];

        if (matchedPairs === emojis.length) {
            setTimeout(winGame, 600);
        }
    } else {
        isLocked = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            isLocked = false;
        }, 1000);
    }
}

function startTimer() {
    clearInterval(timerInterval);
    seconds = 0;
    timerInterval = setInterval(() => {
        seconds++;
        document.getElementById('timer').textContent = formatTime(seconds);
    }, 1000);
}

function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
}

function winGame() {
    clearInterval(timerInterval);

    document.getElementById('final-moves').textContent = moves;
    document.getElementById('final-time').textContent  = formatTime(seconds);

    document.getElementById('win-message').classList.add('show');
}

function exitGame() {
    window.close();
}

function resetGame() {
    clearInterval(timerInterval);
    seconds = 0;
    document.getElementById('timer').textContent = '0:00';
    document.getElementById('win-message').classList.remove('show');
    initGame();
}

initGame();
