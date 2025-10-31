// Game state
let customImage = null;
let score = 0;
let timer = 30;
let gameInterval = null;
let moleInterval = null;
let activeHole = null;
let isGameRunning = false;
let timerInterval = null;

// DOM elements
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const gameGrid = document.getElementById('gameGrid');
const holes = document.querySelectorAll('.hole');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

// Image upload handler
imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            customImage = event.target.result;

            // Display preview
            imagePreview.innerHTML = `<img src="${customImage}" alt="Mole preview">`;
        };
        reader.readAsDataURL(file);
    }
});

// Start game
startBtn.addEventListener('click', () => {
    if (!customImage) {
        alert('Please upload an image first!');
        return;
    }

    if (isGameRunning) {
        pauseGame();
        startBtn.textContent = 'Start Game';
    } else {
        startGame();
        startBtn.textContent = 'Pause Game';
    }
});

// Reset game
resetBtn.addEventListener('click', () => {
    resetGame();
});

// Initialize hole click handlers
holes.forEach((hole, index) => {
    hole.addEventListener('click', () => {
        if (hole.classList.contains('active') && isGameRunning) {
            // Hit the mole!
            score++;
            scoreDisplay.textContent = score;

            // Remove mole and visual feedback
            removeMole(hole);

            // Small visual feedback
            hole.style.transform = 'scale(0.95)';
            setTimeout(() => {
                hole.style.transform = '';
            }, 100);
        }
    });
});

function startGame() {
    isGameRunning = true;
    score = 0;
    timer = 30;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timer;

    startBtn.disabled = false;
    resetBtn.disabled = false;

    // Start timer countdown
    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer;

        if (timer <= 0) {
            endGame();
        }
    }, 1000);

    // Start spawning moles
    spawnMole();
    moleInterval = setInterval(() => {
        spawnMole();
    }, 1000);
}

function pauseGame() {
    isGameRunning = false;
    clearInterval(moleInterval);
    clearInterval(timerInterval);

    // Remove current mole
    if (activeHole !== null) {
        removeMole(holes[activeHole]);
    }
}

function resetGame() {
    isGameRunning = false;
    clearInterval(moleInterval);
    clearInterval(timerInterval);

    score = 0;
    timer = 30;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timer;

    // Remove current mole
    if (activeHole !== null) {
        removeMole(holes[activeHole]);
        activeHole = null;
    }

    startBtn.textContent = 'Start Game';
    startBtn.disabled = false;
}

function endGame() {
    isGameRunning = false;
    clearInterval(moleInterval);
    clearInterval(timerInterval);

    // Remove current mole
    if (activeHole !== null) {
        removeMole(holes[activeHole]);
    }

    startBtn.textContent = 'Start Game';

    setTimeout(() => {
        alert(`Game Over! Your final score is: ${score}`);
    }, 100);
}

function spawnMole() {
    // Remove previous mole if exists
    if (activeHole !== null) {
        removeMole(holes[activeHole]);
    }

    // Select random hole (not the same as previous)
    let newHoleIndex;
    do {
        newHoleIndex = Math.floor(Math.random() * 9);
    } while (newHoleIndex === activeHole);

    activeHole = newHoleIndex;
    const selectedHole = holes[activeHole];

    // Add mole to hole
    selectedHole.classList.add('active');

    // Create and add image element
    const moleImg = document.createElement('img');
    moleImg.src = customImage;
    moleImg.className = 'mole-image';
    moleImg.alt = 'Mole';
    selectedHole.appendChild(moleImg);

    // Auto-remove mole after 1.5 seconds if not clicked
    setTimeout(() => {
        if (selectedHole.classList.contains('active')) {
            removeMole(selectedHole);
            activeHole = null;
        }
    }, 1500);
}

function removeMole(hole) {
    hole.classList.remove('active');
    const moleImg = hole.querySelector('.mole-image');
    if (moleImg) {
        moleImg.remove();
    }
    if (hole === holes[activeHole]) {
        activeHole = null;
    }
}

