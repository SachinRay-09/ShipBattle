const Ships = {
  ship1: {
    ship_length: 1,
    name: "corvettes",
    quantity: 3,
  },
  ship2: {
    ship_length: 2,
    name: "frigates",
    quantity: 2,
  },
  ship3: {
    ship_length: 3,
    name: "destroyer",
    quantity: 2,
  },
  ship4: {
    ship_length: 4,
    name: "aircraft-carrier",
    quantity: 1,
  },
};
const GRID_SIZE = 10;

let occupied = new Set();

function key(x, y) {
  return `${x},${y}`;
}

function chooseOrientation() {
  return Math.random() < 0.5 ? "horizontal" : "vertical";
}

function getDirection(orientation) {
  return orientation === "horizontal" ? [0, 1] : [1, 0];
}

function canPlace(cells) {
  return cells.every(([x, y]) => !occupied.has(key(x, y)));
}

function generateCells(startX, startY, dx, dy, length) {
  const cells = [];

  for (let i = 0; i < length; i++) {
    const x = startX + i * dx;
    const y = startY + i * dy;

    // Boundary check
    if (x >= GRID_SIZE || y >= GRID_SIZE) return null;

    cells.push([x, y]);
  }

  return cells;
}

function placeShip(length) {
  while (true) {
    const orientation = chooseOrientation();
    const [dx, dy] = getDirection(orientation);

    const startX = Math.floor(Math.random() * GRID_SIZE);
    const startY = Math.floor(Math.random() * GRID_SIZE);

    const cells = generateCells(startX, startY, dx, dy, length);

    if (!cells) continue; // out of bounds

    if (!canPlace(cells)) continue; // collision

    // Place ship
    for (const [x, y] of cells) {
      occupied.add(key(x, y));
    }

    break; // success → exit loop
  }
}

function botArrangement() {
  // Place bigger ships first (better success rate)
  const shipList = Object.values(Ships).sort(
    (a, b) => b.ship_length - a.ship_length,
  );

  for (const ship of shipList) {
    for (let i = 0; i < ship.quantity; i++) {
      placeShip(ship.ship_length);
    }
  }
}

// function render() {
//   for (const cell of occupied) {
//     const el = document.getElementById(`bot-${cell}`);
//     if (!el) continue;

//     el.style.backgroundColor = "rgba(120, 217, 255, 0.662)";
//     el.style.border = "1px solid black";
//     el.style.opacity = "0.65";
//   }
// }

botArrangement();
// render();

// console.log("Total filled:", occupied.size); // should ALWAYS be 17

export default Ships;
export { getDirection, generateCells, occupied };
