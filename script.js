const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");

let totalTime = 60;
let timeLeft = totalTime;
let timerInterval = null;
let isPaused = false;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);

  if (timeLeft <= 15) {
    timerDisplay.classList.add("warning");
  } else {
    timerDisplay.classList.remove("warning");
  }
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Time is up! Please take a short break.");

      // Reset buttons after finishing
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      stopBtn.disabled = true;
      pauseBtn.textContent = "Pause";
      isPaused = false;
    }
  }, 1000);
}

startBtn.addEventListener("click", () => {
  if (timeLeft <= 0) {
    timeLeft = totalTime;
    updateDisplay();
  }

  startBtn.disabled = true;
  pauseBtn.disabled = false;
  stopBtn.disabled = false;

  isPaused = false;
  pauseBtn.textContent = "Pause";

  startTimer();
});

pauseBtn.addEventListener("click", () => {
  if (!isPaused) {
    clearInterval(timerInterval);
    timerInterval = null;
    isPaused = true;
    pauseBtn.textContent = "Resume";
  } else {
    isPaused = false;
    pauseBtn.textContent = "Pause";
    startTimer();
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;

  timeLeft = totalTime;
  updateDisplay();

  isPaused = false;
  pauseBtn.textContent = "Pause";

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  stopBtn.disabled = true;
});

updateDisplay();