"use strict";

const choices = ["rock", "paper", "scissors"];
const imageFiles = {
  rock: "images/rock-left.png",
  paper: "images/paper-left.png",
  scissors: "images/scissors-left.png"
};

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;
let roundInProgress = false;

const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");
const message = document.getElementById("game-message");
const choiceButtons = document.querySelectorAll(".choice-btn");

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});
document.getElementById("restart-btn").addEventListener("click", restartGame);

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getRoundResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) return "draw";
  const playerWins =
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper");
  return playerWins ? "win" : "lose";
}

function playRound(playerChoice) {
  if (roundInProgress) return;
  roundInProgress = true;
  choiceButtons.forEach((button) => { button.disabled = true; });
  message.textContent = "La manche est en cours…";
  playerHand.classList.add("shaking");
  computerHand.classList.add("shaking");

  window.setTimeout(() => {
    const computerChoice = getComputerChoice();
    const result = getRoundResult(playerChoice, computerChoice);
    playerHand.src = imageFiles[playerChoice];
    playerHand.alt = `Votre choix : ${choiceName(playerChoice)}`;
    computerHand.src = imageFiles[computerChoice];
    computerHand.alt = `Choix de l'ordinateur : ${choiceName(computerChoice)}`;
    playerHand.classList.remove("shaking");
    computerHand.classList.remove("shaking");
    updateScore(result);
    showResult(result);
    roundInProgress = false;
    choiceButtons.forEach((button) => { button.disabled = false; });
  }, 650);
}

function choiceName(choice) {
  return { rock: "pierre", paper: "feuille", scissors: "ciseaux" }[choice];
}

function updateScore(result) {
  if (result === "win") playerScore += 1;
  if (result === "lose") computerScore += 1;
  if (result === "draw") drawScore += 1;
  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("computer-score").textContent = computerScore;
  document.getElementById("draw-score").textContent = drawScore;
}

function showResult(result) {
  const messages = {
    win: "Bravo, vous avez gagné cette manche !",
    lose: "L'ordinateur gagne cette manche. Réessayez !",
    draw: "Égalité ! Choisissez à nouveau."
  };
  message.textContent = messages[result];
}

function restartGame() {
  if (roundInProgress) return;
  playerScore = 0;
  computerScore = 0;
  drawScore = 0;
  document.getElementById("player-score").textContent = "0";
  document.getElementById("computer-score").textContent = "0";
  document.getElementById("draw-score").textContent = "0";
  playerHand.src = imageFiles.rock;
  computerHand.src = imageFiles.rock;
  playerHand.alt = "Votre choix : pierre";
  computerHand.alt = "Choix de l'ordinateur : pierre";
  message.textContent = "Choisissez pierre, feuille ou ciseaux pour commencer !";
}
