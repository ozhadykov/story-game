// 1. Grab all the elements
const damageButton = document.getElementById("damage-button");
const healButton = document.getElementById("healing-button");
const reviveButton = document.getElementById("revive-button");

const statsContainer = document.querySelector('.stats');
const healthDisplay = document.querySelector(".health-container");
const hpBadge = document.querySelector(".hp-badge");

// define the UI state
let health = 100;
let feedbackTimeout = null;
const FEEDBACK_TIMEOUT = 1000;

const updateHealth = (type) => {

  if (feedbackTimeout !== null) {
    clearTimeout(feedbackTimeout);
  }

  healthDisplay.innerHTML = health;
  hpBadge.innerHTML = type === "damage" ? "-10" : "+10";

  statsContainer.classList.remove("is-damage", "is-healing")
  void statsContainer.offsetWidth

  if (type === "damage") {
    statsContainer.classList.add("is-damage")
  } else if (type === "healing") {
    statsContainer.classList.add("is-healing")
  }

  feedbackTimeout = setTimeout(() => {
    statsContainer.classList.remove("is-damage", "is-healing")
    hpBadge.innerHTML = '';
    feedbackTimeout = null
  }, FEEDBACK_TIMEOUT);

  if (health <= 0) {
    health = 0;
    reviveButton.classList.add("visible");
    healthDisplay.textContent = "You are dead!";
  }
};

// listen for damage button click
damageButton.addEventListener("click", () => {
  if (health - 10 < 0) return;
  health -= 10;
  updateHealth("damage");
});

// listen for heal button click
healButton.addEventListener("click", () => {
  if (health + 10 > 100 || health === 0) return;
  health += 10;
  updateHealth("healing");
});

// listen for revive button click
reviveButton.addEventListener("click", () => {
  health = 100;
  updateHealth();
  reviveButton.classList.remove("visible");
});
