
const home = document.getElementById("homeScreen");

let stars = Number(localStorage.getItem("zenStars") || 0);
let coins = Number(localStorage.getItem("zenCoins") || 0);
let level = 1;
let board = [];
let tray = [];
let selected = null;
let locked = false;

const designs = [
    { symbol: "龍", name: "Дракон", color: "red" },
    { symbol: "蓮", name: "Лотос", color: "pink" },
    { symbol: "竹", name: "Бамбук", color: "green" },
    { symbol: "鶴", name: "Журавль", color: "blue" },
    { symbol: "花", name: "Сакура", color: "pink" },
    { symbol: "鯉", name: "Карп", color: "red" },
    { symbol: "扇", name: "Веер", color: "gold" },
    { symbol: "燈", name: "Фонарь", color: "red" }
];

function save() {
    localStorage.setItem("zenStars", stars);
    localStorage.setItem("zenCoins", coins);
}

function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
}

function makeBoard() {
    const positions = [];

    // Нижний слой: 5 на 4 плитки
    for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 5; x++) {
            positions.push({ x, y, layer: 0 });
        }
    }

    // Верхний слой: 2 на 2 плитки
    for (let y = 1; y <= 2; y++) {
        for (let x = 1; x <= 2; x++) {
            positions.push({ x, y, layer: 1 });
        }
    }

    const types = shuffle(
        designs.flatMap((design, type) =>
            Array(3).fill(type)
        )
    );

    board = positions.map((pos, i) => ({
        id: i,
        type: types[i],
        ...pos
    }));
}

function isFree(tile) {
    const covered = board.some(other =>
        other.layer > tile.layer &&
        Math.abs(other.x - tile.x) < 1 &&
        Math.abs(other.y - tile.y) < 1
    );

    const leftBlocked = board.some(other =>
        other.layer === tile.layer &&
        other.y === tile.y &&
        other.x === tile.x - 1
    );

    const rightBlocked = board.some(other =>
        other.layer === tile.layer &&
        other.y === tile.y &&
        other.x === tile.x + 1
    );

    return !covered && (!leftBlocked || !rightBlocked);
}

function showGame() {
    makeBoard();
    tray = [];
    selected = null;
    locked = false;

    home.innerHTML = `
        <div class="game-screen">

            <div class="game-top">
                <button class="back-button" id="backButton">←</button>
                <div class="game-level">УРОВЕНЬ ${level}</div>
                <div class="game-resources">
                    ⭐ ${stars}　🪙 ${coins}
                </div>
            </div>

            <div class="game-title">
                <h2>ZEN GARDEN</h2>
                <p>Собери три одинаковые плитки</p>
            </div>

            <div class="tray-title">
                ИМПЕРАТОРСКАЯ КОЛЛЕКЦИЯ
                <span id="trayCount">0 / 7</span>
            </div>

            <div class="tile-tray" id="tileTray"></div>

            <div class="board-area">
                <div class="game-board" id="gameBoard"></div>
            </div>

            <div class="game-controls">
                <button id="hintButton">✦ ПОДСКАЗКА</button>
                <button id="shuffleButton">⟳ ПЕРЕМЕШАТЬ</button>
            </div>

            <p class="game-hint" id="gameMessage">
                Выбирай свободные плитки
            </p>
        </div>
    `;

    document.getElementById("backButton").onclick =
        () => location.reload();

    document.getElementById("hintButton").onclick = hint;
    document.getElementById("shuffleButton").onclick = mixBoard;

    renderGame();
}

function renderGame() {
    const boardElement = document.getElementById("gameBoard");

    boardElement.innerHTML = board.map(tile => {
        const free = isFree(tile);
        const design = designs[tile.type];

        return `
            <button
                class="game-tile tile-${design.color}
                ${free ? "free" : "blocked"}
                ${selected === tile.id ? "chosen" : ""}"
                data-id="${tile.id}"
                style="
                    left: calc(${tile.x} * 18%);
                    top: calc(${tile.y} * 22% - ${tile.layer * 7}%);
                    z-index: ${tile.layer + 1};
                "
                ${free ? "" : "disabled"}
            >
                <span class="tile-decoration">❖</span>
                <span class="tile-symbol">${design.symbol}</span>
                <span class="tile-name">${design.name}</span>
            </button>
        `;
    }).join("");

    boardElement.querySelectorAll(".game-tile").forEach(button => {
        button.onclick = () => chooseTile(Number(button.dataset.id));
    });

    document.getElementById("tileTray").innerHTML =
        Array.from({ length: 7 }, (_, i) => {
            const tile = tray[i];

            return `
                <div class="tray-slot ${tile ? "filled" : ""}">
                    ${tile ? `
                        <span>${designs[tile.type].symbol}</span>
                    ` : ""}
                </div>
            `;
        }).join("");

    document.getElementById("trayCount").textContent =
        `${tray.length} / 7`;
}

function chooseTile(id) {
    if (locked) return;

    const tile = board.find(item => item.id === id);
    if (!tile || !isFree(tile)) return;

    selected = id;

    board = board.filter(item => item.id !== id);
    tray.push(tile);
    selected = null;

    const matching = tray.filter(item => item.type === tile.type);

    if (matching.length === 3) {
        tray = tray.filter(item => item.type !== tile.type);
        coins += 5;
        save();
        message("ТРОЙКА СОБРАНА! +5 МОНЕТ");
    }

    renderGame();

    if (board.length === 0 && tray.length === 0) {
        winGame();
        return;
    }

    if (tray.length >= 7) {
        loseGame();
    }
}

function message(text) {
    const element = document.getElementById("gameMessage");
    if (element) element.textContent = text;
}

function hint() {
    const free = board.filter(isFree);

    for (let i = 0; i < free.length; i++) {
        const pair = free.find((tile, j) =>
            j !== i && tile.type === free[i].type
        );

        if (pair) {
            message(
                `Попробуй: ${designs[pair.type].name}`
            );
            return;
        }
    }

    message("Попробуй освободить верхние плитки!");
}

function mixBoard() {
    if (coins < 100) {
        message("Нужно 100 монет для перемешивания");
        return;
    }

    coins -= 100;
    save();

    const types = shuffle(board.map(tile => tile.type));
    board.forEach((tile, i) => tile.type = types[i]);

    renderGame();
    message("Плитки перемешаны!");
}

function winGame() {
    locked = true;
    stars++;
    coins += 20;
    save();

    showResult(
        "ПОБЕДА!",
        "Ты восстановила гармонию сада.",
        "⭐ +1   🪙 +20",
        "СЛЕДУЮЩИЙ УРОВЕНЬ",
        () => {
            level++;
            showGame();
        }
    );
}

function loseGame() {
    locked = true;

    showResult(
        "ЯЧЕЙКИ ЗАПОЛНЕНЫ",
        "Попробуй собрать тройки раньше.",
        "Награды сохранены.",
        "ПОВТОРИТЬ",
        showGame
    );
}

function showResult(title, description, reward, buttonText, action) {
    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">禅</div>
            <h1>${title}</h1>
            <p>${description}</p>
            <div class="result-reward">${reward}</div>
            <button class="main-button" id="resultButton">
                ${buttonText}
            </button>
            <button class="back-button" id="resultBack">
                В ГЛАВНОЕ МЕНЮ
            </button>
        </div>
    `;

    document.getElementById("resultButton").onclick = action;
    document.getElementById("resultBack").onclick =
        () => location.reload();
}

document.getElementById("startButton").onclick = showGame;

document.getElementById("gardenButton").onclick =
    () => alert("Твой китайский сад скоро откроется!");

document.getElementById("shopButton").onclick =
    () => alert("Магазин украшений скоро откроется!");

document.getElementById("settingsButton").onclick =
    () => alert("Настройки скоро появятся!");
