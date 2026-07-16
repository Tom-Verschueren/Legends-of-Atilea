onload = function() {

  // Update the score display
  metalEl.textContent = `${scores.metal}`;
  foodEl.textContent = `${scores.food}`;
  influenceEl.textContent = `${scores.influence}`;
  fuelEl.textContent = `${scores.fuel}`;
  manaEl.textContent = `${scores.mana}`;
  wealthEl.textContent = `${scores.wealth}`;
  moraleEl.textContent = `${scores.morale}`;
  masonryEl.textContent = `${scores.masonry}`;

}

// Use an object to store the scores
let scores = {
  metal: parseInt(localStorage.getItem("metal")) || 0,
  food: parseInt(localStorage.getItem("food")) || 0,
  influence: parseInt(localStorage.getItem("influence")) || 0,
  fuel: parseInt(localStorage.getItem("fuel")) || 0,
  mana: parseInt(localStorage.getItem("mana")) || 0,
  wealth: parseInt(localStorage.getItem("wealth")) || 0,
  morale: parseInt(localStorage.getItem("morale")) || 0,
  masonry: parseInt(localStorage.getItem("masonry")) || 0
};

const metalEl = document.getElementById('metal-score');
const foodEl = document.getElementById('food-score');
const influenceEl = document.getElementById('influence-score');
const fuelEl = document.getElementById('fuel-score');
const manaEl = document.getElementById('mana-score');
const wealthEl = document.getElementById('wealth-score');
const moraleEl = document.getElementById('morale-score');
const masonryEl = document.getElementById('masonry-score');

function addToScore(sort, points) {
  // Update the score
  if (scores[sort] + points >= 0) {
    scores[sort] += points;
  }

  // Update the score display
  metalEl.textContent = `${scores.metal}`;
  foodEl.textContent = `${scores.food}`;
  influenceEl.textContent = `${scores.influence}`;
  fuelEl.textContent = `${scores.fuel}`;
  manaEl.textContent = `${scores.mana}`;
  wealthEl.textContent = `${scores.wealth}`;
  moraleEl.textContent = `${scores.morale}`;
  masonryEl.textContent = `${scores.masonry}`;

  //set localstorage
  localStorage.setItem("metal", scores.metal);
  localStorage.setItem("food", scores.food);
  localStorage.setItem("influence", scores.influence);
  localStorage.setItem("fuel", scores.fuel);
  localStorage.setItem("mana", scores.mana);
  localStorage.setItem("wealth", scores.wealth);
  localStorage.setItem("morale", scores.morale);
  localStorage.setItem("masonry", scores.masonry);
}
