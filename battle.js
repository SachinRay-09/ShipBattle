import { occupied } from "./bot_logic.js";
import { placed_ship_index } from "./player_logic.js";

let playerHitBox = new Set();
let botHitBox = new Set();
let player_score = 0;
let bot_score = 0;
let currentChance = "player";
let isGameFinished = false;

export function initBattle() {
  // attach player listeners once

  turnShower(currentChance);
  const botButtons = document.querySelectorAll("#bot-grid button");
  botButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isGameFinished || currentChance !== "player") return;

      if (occupied.has(btn.value) && !playerHitBox.has(btn.value)) {
        playerHitBox.add(btn.value);
        player_score += 1;
        btn.classList.add("hit");
        btn.textContent = "HIT";
        playerScoreRender(player_score);
        if (player_score >= 17) {
          isGameFinished = true;
          winnerAnnouncer("Player");
          return;
        }
      } else {
        btn.classList.add("miss");
        btn.textContent = "MISS";
        currentChance = "bot";
        botTurn();
      }
    });
  });
}

function botTurn() {
  if (isGameFinished) return;

  turnShower(currentChance);

  setTimeout(() => {
    const botAttackIndex = botAttackIndexGenerator(botHitBox);
    hit(botAttackIndex);

    if (bot_score >= 17) {
      isGameFinished = true;
      winnerAnnouncer("Bot");
      return;
    }

    currentChance = "player";
    turnShower(currentChance);
  }, 1000);
}

function hit(botAttackIndex) {
  const key = `${botAttackIndex[0]},${botAttackIndex[1]}`;
  if (placed_ship_index.has(key) && !botHitBox.has(key)) {
    botHitBox.add(key);
    const el = document.getElementById(key);
    if (el) {
      el.classList.add("sunk");
      el.textContent = "HIT";
    }
    bot_score += 1;
    botScoreRender(bot_score);

    const directions = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    for (const [dx, dy] of directions) {
      const nx = botAttackIndex[0] + dx;
      const ny = botAttackIndex[1] + dy;
      if (nx >= 0 && nx < 10 && ny >= 0 && ny < 10) {
        hit([nx, ny]);
      }
    }
  }
}

function playerScoreRender(player_score) {
  const player_stat = document.getElementById("player_score");
  player_stat.textContent = `(${player_score})`;
}

function botScoreRender(bot_score) {
  const bot_stat = document.getElementById("bot_score");
  bot_stat.textContent = `(${bot_score})`;
}

function botAttackIndexGenerator(botHitBox) {
  const i = Math.floor(Math.random() * 10);
  const j = Math.floor(Math.random() * 10);
  if (botHitBox.has(`${i},${j}`)) {
    return botAttackIndexGenerator(botHitBox);
  } else return [i, j];
}

function turnShower(currentChance) {
  document.getElementById("turn-shower").textContent =
    `${currentChance}'s turn`;
}

function winnerAnnouncer(winner) {
  const winner_overlay = document.createElement("div");
  winner_overlay.style.position = "fixed";
  winner_overlay.style.top = "0";
  winner_overlay.style.left = "0";
  winner_overlay.style.width = "100%";
  winner_overlay.style.height = "100%";
  winner_overlay.style.display = "flex";
  winner_overlay.style.alignItems = "center";
  winner_overlay.style.justifyContent = "center";
  winner_overlay.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
  winner_overlay.style.fontSize = "36px";
  winner_overlay.style.fontWeight = "bold";
  winner_overlay.style.color = "white";
  winner_overlay.style.zIndex = "9999";
  winner_overlay.textContent = `${winner} Wins!`;

  document.body.appendChild(winner_overlay);
}
