const grid = document.getElementById("player-grid");

const bot_grid = document.getElementById("bot-grid");

for (let i = 0; i < 10; i++) {
  for (let j = 0; j < 10; j++) {
    const btn = document.createElement("button");
    btn.className = `${i},${j}`;
    btn.id = `${i},${j}`;
    btn.value = `${i},${j}`;
    grid.appendChild(btn);
    const btn_bot = document.createElement("button");
    btn_bot.className = `${i},${j}`;
    btn_bot.id = `bot-${i},${j}`;
    btn_bot.value = `${i},${j}`;
    bot_grid.appendChild(btn_bot);
  }
}

const j_index = document.getElementById("j-index");

const i_index = document.getElementById("i-index");

for (let i = 0; i < 10; i++) {
  const top_index = document.createElement("p");
  top_index.textContent = `${i}`;
  top_index.className = "top_index";
  j_index.appendChild(top_index);
  const side_index = document.createElement("p");
  side_index.textContent = `${i}`;
  side_index.className = "side_index";
  i_index.appendChild(side_index);
}

const j_bot_index = document.getElementById("j-bot-index");

const i_bot_index = document.getElementById("i-bot-index");

for (let i = 0; i < 10; i++) {
  const top_index_bot = document.createElement("p");
  top_index_bot.textContent = `${i}`;
  top_index_bot.className = "top_index_bot";
  j_bot_index.appendChild(top_index_bot);
  const side_index_bot = document.createElement("p");
  side_index_bot.textContent = `${i}`;
  side_index_bot.className = "side_index_bot";
  i_bot_index.appendChild(side_index_bot);
}
