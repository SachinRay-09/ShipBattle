import { initBattle } from "./battle.js";
import Ships, { getDirection, generateCells } from "./bot_logic.js";

const ship_wreck = document.getElementById("ship-wreck");

let placing_ship_length = 0;

export let placed_ship_index = new Set();

let unplaced_ship = structuredClone(Ships);

let orientation = "horizontal";

function canPlace(cells) {
  return cells.every(([x, y]) => !placed_ship_index.has(key(x, y)));
}

function key(x, y) {
  return `${x},${y}`;
}

function ship_wreck_maker() {
  Object.values(unplaced_ship).forEach((element) => {
    let width = `${element.ship_length * 40}px`;

    let height = "40px";
    for (let i = 0; i < element.quantity; i++) {
      const ship = document.createElement("button");
      ship.style.width = width;
      ship.style.height = height;
      ship.style.backgroundColor = "rgba(120, 217, 255, 0.860)";
      ship.value = orientation;
      ship.id = `${element.ship_length}${i}`;
      ship_wreck.appendChild(ship);
      ship.addEventListener("click", () => {
        placing_ship_length = element.ship_length;
        orientation = ship.value;
      });
      ship.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        [width, height] = [height, width];
        ship.style.width = width;
        ship.style.height = height;
        if (orientation === "horizontal") {
          orientation = "vertical";
          ship.value = orientation;
        } else {
          orientation = "horizontal";
          ship.value = orientation;
        }
      });
    }
  });
}

const buttons = document.querySelectorAll("#player-grid button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (placing_ship_length != 0) {
      let red_flag = 0;
      const [i, j] = button.value.split(",").map(Number);
      const [dx, dy] = getDirection(orientation);
      const cells = generateCells(i, j, dx, dy, placing_ship_length);
      if (!cells) {
        red_flag = 1;
        alert("Choose within the bound");
      } else if (!canPlace(cells)) {
        red_flag = 1;
        alert("Choose other place to avoid overlapping ");
      }
      if (red_flag == 0) {
        for (const [x, y] of cells) {
          placed_ship_index.add(key(x, y));
        }
        if (placing_ship_length != 0) {
          unplaced_ship[`ship${placing_ship_length}`].quantity -= 1;
          // ship_wreck.innerHTML = "";
          // ship_wreck_maker();

          if (document.getElementById(`${placing_ship_length}0`))
            document.getElementById(`${placing_ship_length}0`).remove();
          else if (document.getElementById(`${placing_ship_length}1`))
            document.getElementById(`${placing_ship_length}1`).remove();
          else if (document.getElementById(`${placing_ship_length}2`))
            document.getElementById(`${placing_ship_length}2`).remove();
        }
        if (ship_wreck.childElementCount === 0) {
          ship_wreck.remove();
          const btn = document.createElement("button");
          btn.className = "ready";
          btn.id = "ready";
          btn.textContent = "Ready";
          btn.addEventListener("click", () => {
            initBattle();
            document.getElementById("ready-check").remove();
          });
          document.getElementById("ready-check").appendChild(btn);
        }
        placing_ship_length = 0;
        render();
      }
    }
    // placed_ship_index.push(button.value);
    // console.log(placed_ship_index); // or button.id
  });
});

function render() {
  for (const cell of placed_ship_index) {
    const el = document.getElementById(`${cell}`);
    if (!el) continue;

    // mark cell as containing a placed ship
    el.classList.add("ship");
    el.classList.remove("miss", "hit", "sunk");
    // ensure content/spacing is consistent
    el.textContent = "";
  }
}

ship_wreck_maker();

render();
