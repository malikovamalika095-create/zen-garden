const home = document.getElementById("homeScreen");

const tileImages = [
    "01_dragon.png",
    "02_lotus.png",
    "03_koi.png",
    "04_crane.png",
    "05_pagoda.png",
    "06_bamboo.png",
    "07_fan.png",
    "08_lantern.png",
    "09_sakura.png",
    "10_yin_yang.png",
    "11_phoenix.png",
    "12_peony.png",
    "13_plum_blossom.png",
    "14_lotus_pod.png",
    "15_good_luck_knot.png"
];

const assetPath = "assets/ZEN_GARDEN_15_TILES/";

let board = [];
let tray = [];
let stars = 0;
let coins = 0;
let gameFinished = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showHome() {
    location.reload();
}

function showScreen(title, description) {
    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">🏮</div>
            <h1>${title}</h1>
            <p>${description}</p>
            <button class="main-button" onclick="location.reload()">
                ← НАЗАД
            </button>
        </div>
    `;
}

function startGame() {
    gameFinished = false;
    tray = [];

    const designs = [];

    tileImages.forEach((image, index) => {
        for (let i = 0; i < 4; i++) {
            designs.push({
                type: index,
                image: image
            });
        }
    });

    shuffle(designs);

    const positions = [];

    // Нижний слой: 48 плиток
    for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 6; x++) {
            positions.push({
                x: x,
                y: y,
                layer: 0
            });
        }
    }

    // Верхний слой: 12 плиток
    for (let y = 2; y < 5; y++) {
        for (let x = 1; x < 5; x++) {
            positions.push({
                x: x,
                y: y,
                layer: 1
            });
        }
    }

    board = positions.map((position, index) => ({
        id: index,
        type: designs[index].type,
        image: designs[index].image,
        x: position.x,
        y: position.y,
        layer: position.layer,
        removed: false
    }));

    renderGame();
}

function isFree(tile) {
    if (tile.removed) return false;

    const covered = board.some(other =>
        !other.removed &&
        other.layer > tile.layer &&
        Math.abs(other.x - tile.x) < 0.8 &&
        Math.abs(other.y - tile.y) < 0.8
    );

    if (covered) return false;

    const leftBlocked = board.some(other =>
        !other.removed &&
        other.layer === tile.layer &&
        other.y === tile.y &&
        other.x === tile.x - 1
    );

    const rightBlocked = board.some(other =>
        !other.removed &&
        other.layer === tile.layer &&
        other.y === tile.y &&
        other.x === tile.x + 1
    );

    return !leftBlocked || !rightBlocked;
}

function renderGame() {
    if (gameFinished) return;

    home.innerHTML = `
        <div class="game-screen">

            <div class="game-top">
                <button class="back-button" id="backButton">←</button>
                <div class="game-level">УРОВЕНЬ 1</div>
                <div class="game-resources">⭐ ${stars}</div>
            </div>

            <div class="game-title">
                <h2>ZEN GARDEN</h2>
                <p>Найди две одинаковые плитки</p>
            </div>

            <div class="tray-title">
                <span>ТВОИ ПЛИТКИ</span>
                <span>${tray.length}/5</span>
            </div>

            <div class="tile-tray">
                ${Array.from({ length: 5 }, (_, index) => {
                    const tile = tray[index];

                    return `
                        <div class="tray-slot ${tile ? "filled" : ""}">
                            ${tile
                                ? `<img src="${assetPath + tile.image}">`
                                : ""}
                        </div>
                    `;
                }).join("")}
            </div>

            <div class="board-area">
                <div class="game-board">
                    ${board
                        .filter(tile => !tile.removed)
                        .map(tile => {
                            const free = isFree(tile);

                            return `
                                <button
                                    class="game-tile ${free ? "free" : "blocked"}"
                                    data-id="${tile.id}"
                                    style="
                                        left: ${2 + tile.x * 16}%;
                                        top: ${3 + tile.y * 11 - tile.layer * 3}%;
                                        z-index: ${tile.layer + 1};
                                    "
                                    ${free ? "" : "disabled"}
                                >
                                    <img src="${assetPath + tile.image}">
                                </button>
                            `;
                        }).join("")}
                </div>
            </div>

            <div class="game-controls">
                <button id="hintButton">💡 ПОДСКАЗКА</button>
                <button id="mixButton">🔄 ПЕРЕМЕШАТЬ</button>
            </div>

            <p class="game-hint" id="gameHint">
                Собирай пары одинаковых плиток
            </p>
        </div>
    `;

    document.getElementById("backButton")
        .addEventListener("click", showHome);

    document.querySelectorAll(".game-tile.free")
        .forEach(button => {
            button.addEventListener("click", () => {
                chooseTile(Number(button.dataset.id));
            });
        });

    document.getElementById("hintButton")
        .addEventListener("click", showHint);

    document.getElementById("mixButton")
        .addEventListener("click", mixBoard);
}

function chooseTile(id) {
    if (gameFinished) return;

    const tile = board.find(item => item.id === id);

    if (!tile || !isFree(tile)) return;

    tray.push(tile);
    tile.removed = true;

    const pair = tray.filter(item => item.type === tile.type);

    if (pair.length === 2) {
        tray = tray.filter(item => item.type !== tile.type);
        stars += 2;
    }

    if (board.every(item => item.removed)) {
        winGame();
        return;
    }

    if (tray.length >= 5) {
        loseGame();
        return;
    }

    renderGame();
}

function showHint() {
    const freeTiles = board.filter(tile => isFree(tile));

    if (freeTiles.length === 0) return;

    const types = {};

    freeTiles.forEach(tile => {
        types[tile.type] = (types[tile.type] || 0) + 1;
    });

    const match = freeTiles.find(tile => types[tile.type] >= 2);

    const hint = document.getElementById("gameHint");

    if (match) {
        hint.textContent = "✨ Ищи пару: " +
            tileImages[match.type].replace(".png", "");
    } else {
        hint.textContent = "🌸 Выбери любую свободную плитку";
    }
}

function mixBoard() {
    const remaining = board.filter(tile => !tile.removed);
    const types = shuffle(remaining.map(tile => tile.type));

    remaining.forEach((tile, index) => {
        tile.type = types[index];
        tile.image = tileImages[tile.type];
    });

    renderGame();
}

function winGame() {
    gameFinished = true;
    stars += 20;
    coins += 10;

    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">🌸</div>
            <h1>ПОБЕДА!</h1>
            <p>Ты восстановила гармонию сада.</p>
            <div class="result-reward">
                ⭐ +20 звёзд<br>
                🪙 +10 монет
            </div>
            <button class="main-button" onclick="startGame()">
                ИГРАТЬ ЕЩЁ
            </button>
            <button class="back-button" onclick="location.reload()">
                В МЕНЮ
            </button>
        </div>
    `;
}

function loseGame() {
    gameFinished = true;

    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">🏮</div>
            <h1>НЕТ МЕСТА!</h1>
            <p>Семь ячеек заполнены.<br>Попробуй ещё раз.</p>
            <button class="main-button" onclick="startGame()">
                ПОВТОРИТЬ
            </button>
            <button class="back-button" onclick="location.reload()">
                В МЕНЮ
            </button>
        </div>
    `;
}

document.getElementById("startButton")
    .addEventListener("click", startGame);

document.getElementById("gardenButton")
    .addEventListener("click", () => {
        showScreen("МОЙ САД 🌸", "Здесь ты будешь украшать свой китайский сад!");
    });

document.getElementById("shopButton")
    .addEventListener("click", () => {
        showScreen("МАГАЗИН 🏮", "Здесь будут украшения за заработанные звёзды!");
    });

document.getElementById("settingsButton")
    .addEventListener("click", () => {
        showScreen("НАСТРОЙКИ ⚙", "Настройки игры появятся здесь.");
    });
