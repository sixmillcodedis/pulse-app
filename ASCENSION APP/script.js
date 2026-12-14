const startBtn = document.getElementById('start-btn');

const resetBtn = document.getElementById('reset-btn');

const focusBtn = document.getElementById('focus-btn');

const deepBtn = document.getElementById('deep-btn');

const shortBtn = document.getElementById('short-btn');

const longBtn = document.getElementById('long-btn');

const timerLabel = document.getElementById('timer-label');

const totalTime = document.getElementById('total-time');

const timer = document.getElementById('timer');

let timeLeft = 25 * 60; 

let sessionDuration = 25 * 60;
 
let timerInterval = null;

let isRunning = false;

let currentMode = 'focus';

let totalFocusMinutes = 0;

let endTime = 0; 

function updateTimer() {
    
    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60; 

    timer.textContent = 
        String(minutes).padStart(2, "0") + 
        ":" +
        String(seconds).padStart(2, "0");
}

updateTimer();

function startTimer() {

    if (isRunning || timeLeft <= 0) {
        return;
    }

    isRunning = true;

    startBtn.textContent = "Pause"; 

    endTime = Date.now() + timeLeft * 1000;

    timerInterval = setInterval(function() {

        timeLeft = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        updateTimer();

        if (timeLeft === 0 ) {
            finishSession();
        }

    }, 250);
}

function pauseTimer() {

    if (!isRunning) {
        return;
    }

    timeLeft = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
    );

    if (timeLeft ===0) {
        finishSession();
        return;
    }

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;
    
    startBtn.textContent = "Resume"; 

    updateTimer();
}

function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;
    
    isRunning = false;

    timeLeft = sessionDuration;

    startBtn.textContent = 
         currentMode === "focus" || currentMode === "deep"
            ? "Start"
            : "Start Break";

    if (currentMode === "focus") {
    timerLabel.textContent = "Focus Session";

    } else if (currentMode === "deep") {
        timerLabel.textContent = "Deep Work Session";

    } else if (currentMode === "short") {
        timerLabel.textContent = "Short Break";

    } else {
        timerLabel.textContent = "Long Break";
    }

    updateTimer();
}

startBtn.addEventListener('click', function() {
    
    if (isRunning) {

        pauseTimer();

    } else {

        if (timeLeft === 0) {
            resetTimer();
        }

        startTimer();

    }
});

resetBtn.addEventListener('click', resetTimer);

function setMode(mode, minutes, label) {
    
    currentMode = mode;

    sessionDuration = minutes * 60;

    timerLabel.textContent = label;
    
    resetTimer();

    focusBtn.classList.remove('active');

    shortBtn.classList.remove('active');

    longBtn.classList.remove('active');

    deepBtn.classList.remove('active');

    if (mode === 'focus') {
        focusBtn.classList.add('active');
    } else if (mode === 'short') {

        shortBtn.classList.add('active');

    } else if (mode === 'deep') {
        deepBtn.classList.add('active');

    } else {
        longBtn.classList.add('active');
    } 
} 

focusBtn.addEventListener("click", function () {

    setMode("focus", 25, "Focus Session");

});

shortBtn.addEventListener("click", function () {

    setMode("short", 5, "Short Break");

});

longBtn.addEventListener("click", function () {

    setMode("long", 15, "Long Break");

});

deepBtn.addEventListener("click", function () {

    setMode("deep", 50, "Deep Work Session");

});

function finishSession() {

  clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    timeLeft = 0;

    updateTimer();

    if (currentMode === "focus" || currentMode === "deep") {

        totalFocusMinutes += sessionDuration / 60;

        updateStats();
    }

    startBtn.textContent = "Start Again";

    timerLabel.textContent = "Session Complete!";
}

function updateStats() {

    let hours = Math.floor(totalFocusMinutes / 60);

    let minutes = Math.floor(totalFocusMinutes % 60);

    totalTime.textContent =
        hours + "h " + minutes + "m";

}

setMode("focus", 25, "Focus Session");

updateStats();

const pages = document.querySelectorAll('.page');

const navButtons = document.querySelectorAll('.bottom-nav button'

);

function showPage(pageName) {

    pages.forEach(function (page) {

        page.classList.remove("active-page");

    });

    const selectedPage = document.getElementById(
        pageName + "-page"
    );

    selectedPage.classList.add("active-page");

}

navButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pageName = button.dataset.page;

        showPage(pageName);

        navButtons.forEach(function (navButton) {

            navButton.classList.remove("active");

        });

        button.classList.add("active");

    });

});