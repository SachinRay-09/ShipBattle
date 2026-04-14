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

let filledBoxTrackerBot = new Set();

function chooseOrientation() {
  const Orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
  return Orientation;
}

function generateIndex(ship_length, orientation) {
  if (orientation === "vertical") {
    const index_i = Math.floor(Math.random() * (10 - ship_length));
    const index_j = Math.floor(Math.random() * 10);
    return [index_i, index_j];
  } else {
    const index_i = Math.floor(Math.random() * 10);
    const index_j = Math.floor(Math.random() * (10 - ship_length));
    return [index_i, index_j];
  }
}

function render() {
  for (const item of filledBoxTrackerBot) {
    const current_index = document.getElementById(`bot-${item}`);
    current_index.style.backgroundColor = "rgba(120, 217, 255, 0.662)";
    current_index.style.border = "1px solid black";
    current_index.style.opacity = "0.65";
    current_index.style.margin = "0";
    current_index.style.padding = "0";
  }
}

function placeShip(ship_length) {
  let Orientation = chooseOrientation();
  let index = generateIndex(ship_length, Orientation);

  if (Orientation == "vertical") {
    while (
      Array.from({ length: ship_length }).some((_, i) =>
        filledBoxTrackerBot.has(`${index[0] + i},${index[1]}`),
      )
    ) {
      index = generateIndex(ship_length, Orientation);
    }

    for (let i = 0; i < ship_length; i++) {
      const box_id = `${index[0] + i},${index[1]}`;
      filledBoxTrackerBot.add(box_id);
    }
  } else {
    while (
      Array.from({ length: ship_length }).some((_, i) =>
        filledBoxTrackerBot.has(`${index[0]},${index[1] + i}`),
      )
    ) {
      index = generateIndex(ship_length, Orientation);
    }

    for (let i = 0; i < ship_length; i++) {
      const box_id = `${index[0]},${index[1] + i}`;
      filledBoxTrackerBot.add(box_id);
    }
  }
}

function botArrangement() {
  for (let i = 1; i <= Object.keys(Ships).length; i++) {
    const a = `ship${i}`;
    for (let j = 0; j < Ships[a].quantity; j++) {
      placeShip(Ships[a].ship_length);
    }
  }
}

botArrangement();
render();
console.log(filledBoxTrackerBot);
