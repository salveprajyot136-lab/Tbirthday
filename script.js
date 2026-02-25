const wishes = { /* your wishes object stays the same */ };
const dailyPasswords = { /* your dailyPasswords object stays the same */ };
const animals = [ /* your animals array stays the same */ ];

// Get current day in March (1-15)
function getCurrentDay() {
  const now = new Date();
  const month = now.getMonth(); // March = 2
  const day = now.getDate();

  // Testing mode
  const urlParams = new URLSearchParams(window.location.search);
  const testDay = urlParams.get('testDay');
  if (testDay && testDay >= 1 && testDay <= 15) {
    return parseInt(testDay);
  }

  if (month === 2 && day >= 1 && day <= 15) {
    return day;
  }

  return null;
}

// Display countdown
function showCountdown() {
  const today = getCurrentDay();
  const countdownElement = document.getElementById('countdownText');

  if (!today) {
    countdownElement.innerHTML = "This website is only accessible from March 1-15 💖";
    document.getElementById('passwordSection').style.display = 'none';
    return;
  }

  if (today === 15) {
    countdownElement.innerHTML = "🎂 Today is your day 🤍";
    countdownElement.classList.add('birthday-message');
    triggerFirecrackers();
  } else {
    const daysLeft = 15 - today;
    countdownElement.innerHTML = `✨ ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} until the special day! 💖`;
  }
}

// Update daily animal
function showDailyAnimal() {
  const today = getCurrentDay();
  if (!today) return;

  const animalContainer = document.getElementById('animalContainer');
  animalContainer.innerHTML = animals[today - 1];
}

// Unlock message
function unlockMessage() {
  const today = getCurrentDay();
  const passwordInput = document.getElementById('passwordInput');
  const unlockBtn = document.querySelector('.unlock-btn');
  const errorMessage = document.getElementById('errorMessage');
  const enteredPassword = passwordInput.value.trim();

  if (!today) {
    errorMessage.innerHTML = "This website is only accessible from March 1-15 💖";
    return;
  }

  if (enteredPassword === dailyPasswords[today]) {
    const card = document.getElementById('mainCard');
    card.classList.add('flipping');

    setTimeout(() => {
      document.getElementById('passwordSection').style.display = 'none';
      const contentSection = document.getElementById('contentSection');
      contentSection.classList.remove('hidden');
      document.getElementById('messageBox').innerHTML = wishes[today];
      card.classList.remove('flipping');

      // Clear error and input
      errorMessage.innerHTML = '';
      passwordInput.value = '';
    }, 1000); // full animation duration
  } else {
    errorMessage.innerHTML = "Only for you 🤍";
    passwordInput.value = '';

    // Shake both input and button
    [passwordInput, unlockBtn].forEach(el => {
      el.style.animation = 'shake 0.5s';
      el.style.animationIterationCount = '1';
    });

    // Reset animation after done
    setTimeout(() => {
      [passwordInput, unlockBtn].forEach(el => {
        el.style.animation = '';
      });
    }, 500);
  }
}

// Firecrackers
function triggerFirecrackers() {
  const container = document.getElementById('firecrackersContainer');
  container.classList.add('active');

  const crackers = ['🎆', '🎇', '✨', '🎉', '🎊'];

  let count = 0;
  const interval = setInterval(() => {
    if (count >= 30) {
      clearInterval(interval);
      return;
    }

    const firecracker = document.createElement('div');
    firecracker.className = 'firecracker';
    firecracker.innerHTML = crackers[Math.floor(Math.random() * crackers.length)];
    firecracker.style.left = Math.random() * 100 + '%';
    firecracker.style.top = Math.random() * 100 + '%';
    container.appendChild(firecracker);

    setTimeout(() => firecracker.remove(), 1500);
    count++;
  }, 200);
}

// Update heading and extra hearts for Day 15
function updateHeadingForDay15() {
  const today = getCurrentDay();
  if (today === 15) {
    const mainTitle = document.querySelector('.main-title');
    mainTitle.innerHTML = '💖 Wish you many many happy returns of day my dear Badak 💖';

    const heartsContainer = document.querySelector('.hearts-container');
    for (let i = 0; i < 10; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.innerHTML = ['💖', '💕', '💗', '💓', '💞'][Math.floor(Math.random() * 5)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.animationDuration = (10 + Math.random() * 5) + 's';
      heart.style.animationDelay = Math.random() * 3 + 's';
      heartsContainer.appendChild(heart);
    }
  }
}

// Automatic countdown update every second
function startCountdownUpdater() {
  showCountdown();
  setInterval(showCountdown, 1000); // update countdown every second
}

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('passwordInput');
  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') unlockMessage();
  });

  showDailyAnimal();
  updateHeadingForDay15();
  startCountdownUpdater();
});