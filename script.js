const home = document.getElementById("homeScreen");

const tileImages = [
    "01_dragon.png", "02_lotus.png", "03_koi.png",
    "04_crane.png", "05_pagoda.png", "06_bamboo.png",
    "07_fan.png", "08_lantern.png", "09_sakura.png",
    "10_yin_yang.png", "11_phoenix.png", "12_peony.png",
    "13_plum_blossom.png", "14_lotus_pod.png",
    "15_good_luck_knot.png"
];

const assetPath = "assets/ZEN_GARDEN_15_TILES/";

let board = [];
let tray = [];
let stars = Number(localStorage.getItem("zenStars")) || 0;
let coins = Number(localStorage.getItem("zenCoins")) || 0;
let gameFinished = false;
let resolving = false;

let audioContext = null;
let musicEnabled = localStorage.getItem("zenMusic") !== "off";
let soundEnabled = localStorage.getItem("zenSound") !== "off";
let currentLevel = Math.max(1, Number(localStorage.getItem("zenLevel")) || 1);
let musicTimer = null;
let musicStep = 0;
let backgroundMusic = null;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Звуковая система
function prepareAudio() {
    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContextClass) {
            audioContext = new AudioContextClass();
        }
    }

    if (audioContext && audioContext.state === "suspended") {
        audioContext.resume();
    }
}

function playTone(frequency, duration, volume = 0.04, type = "sine") {
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}


// Деревянный звук плитки
function playWoodTap(volume = 0.12, pitch = 1) {
    if (!soundEnabled) return;
    prepareAudio();
    if (!audioContext) return;

    const now = audioContext.currentTime;
    const duration = 0.16;

    const buffer = audioContext.createBuffer(
        1, Math.floor(audioContext.sampleRate * duration),
        audioContext.sampleRate
    );
    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
        const fade = Math.exp(-i / (audioContext.sampleRate * 0.025));
        data[i] = (Math.random() * 2 - 1) * fade;
    }

    const noise = audioContext.createBufferSource();
    noise.buffer = buffer;

    const filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1100 * pitch;

    const gain = audioContext.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    noise.start(now);
    noise.stop(now + duration);
}

function playTileClick() {
    playWoodTap(0.10, 1);
}

function playPairSound() {
    playWoodTap(0.17, 1.15);
    setTimeout(() => playWoodTap(0.14, 0.85), 85);
}

// Мягкая мелодия в стиле китайской бамбуковой флейты
const fluteNotes = [
    587.33, 659.25, 783.99, 659.25,
    587.33, 523.25, 587.33, 659.25,
    783.99, 880.00, 783.99, 659.25,
    587.33, 523.25, 493.88, 523.25
];

function playFluteNote(frequency) {
    if (!audioContext || !musicEnabled) return;

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const overtone = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const breath = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    overtone.type = "sine";
    overtone.frequency.value = frequency * 2.01;

    filter.type = "lowpass";
    filter.frequency.value = 2400;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);

    breath.gain.value = 0.12;

    oscillator.connect(filter);
    overtone.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now);
    overtone.start(now);
    oscillator.stop(now + 1.3);
    overtone.stop(now + 1.3);
}

function startMusic() {
    if (!musicEnabled) return;

    if (!backgroundMusic) {
        backgroundMusic = new Audio("garden-music.mp3");
        backgroundMusic.loop = true;
        backgroundMusic.volume = 0.22;
    }

    backgroundMusic.play().catch(error => {
        console.log("Нажми кнопку музыки ещё раз:", error);
    });
}

function stopMusic() {
    if (backgroundMusic) {
        backgroundMusic.pause();
    }
}
function toggleMusic() {
    musicEnabled = !musicEnabled;
    localStorage.setItem("zenMusic", musicEnabled ? "on" : "off");

    if (musicEnabled) startMusic();
    else stopMusic();

    renderSettings();
}

function toggleSounds() {
    soundEnabled = !soundEnabled;
    localStorage.setItem("zenSound", soundEnabled ? "on" : "off");
    renderSettings();
}

function renderSettings() {

    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">⚙️</div>
            <h1>НАСТРОЙКИ</h1>
            <p>Настрой свой китайский сад</p>

            <button class="main-button" id="musicSettingButton">
                ${musicEnabled ? "🎵 МУЗЫКА: ВКЛ" : "🔇 МУЗЫКА: ВЫКЛ"}
            </button>

            <button class="main-button" id="soundSettingButton">
                ${soundEnabled ? "🪵 ЗВУКИ: ВКЛ" : "🔕 ЗВУКИ: ВЫКЛ"}
            </button>

            <button class="back-button" id="settingsBackButton">
                ← НАЗАД
            </button>
        </div>
    `;

    document.getElementById("musicSettingButton")
        .addEventListener("click", toggleMusic);

    document.getElementById("soundSettingButton")
        .addEventListener("click", toggleSounds);

    document.getElementById("settingsBackButton")
        .addEventListener("click", () => location.reload());
}

function showHome() {
    stopMusic();
    location.reload();
}


function showScreen(title, description) {
    stopMusic();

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

function showGarden() {
    stopMusic();

    home.innerHTML = `
        <div class="garden-screen">
            <div class="garden-topbar">
                <button class="back-button" id="gardenBack">← НАЗАД</button>
                <h1>МОЙ САД 🌸</h1>
                <div class="garden-coins">🪙 ${coins}</div>
            </div>

            <div class="garden-landscape">
                <div class="garden-empty-message">
                    <span>🌸</span>
                    <p>Твой сад начинается здесь</p>
                    <small>Скоро здесь появятся твои украшения</small>
                </div>
            </div>

            <div class="garden-bottom">
                <button class="main-button" id="openGardenShop">
                    🏮 УКРАШЕНИЯ
                </button>
            </div>
        </div>
    `;

    placeSakura();
    document.getElementById("gardenBack")
        .addEventListener("click", () => location.reload());

    document.getElementById("openGardenShop")
        .addEventListener("click", openGardenInventory);
}

function startGame() {
    prepareAudio();
    if (musicEnabled) startMusic();

    gameFinished = false;
    resolving = false;
    tray = [];

    const tileCount = Math.min(60, 12 + (currentLevel - 1) * 8);

    const positions = [];

    for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 6; x++) {
            positions.push({ x, y, layer: 0 });
        }
    }

    for (let y = 2; y < 5; y++) {
        for (let x = 1; x < 5; x++) {
            positions.push({ x, y, layer: 1 });
        }
    }

    const selectedPositions = positions.slice(0, tileCount);

    // Создаём только полные пары одинаковых плиток
    const designs = [];

    for (let i = 0; i < tileCount / 2; i++) {
        const type = Math.floor(Math.random() * tileImages.length);
        designs.push({ type, image: tileImages[type] });
        designs.push({ type, image: tileImages[type] });
    }

    shuffle(designs);
    shuffle(selectedPositions);

    board = selectedPositions.map((position, index) => ({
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

// Правила доступности плиток
function isFree(tile) {
    if (tile.removed) return false;

    // Нельзя брать плитку, если над ней есть другая
    const covered = board.some(other =>
        !other.removed &&
        other.layer > tile.layer &&
        Math.abs(other.x - tile.x) < 0.8 &&
        Math.abs(other.y - tile.y) < 0.8
    );

    if (covered) return false;

    // Проверяем соседей слева и справа на том же уровне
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

    // Должна быть свободна хотя бы одна боковая сторона
    return !leftBlocked || !rightBlocked;
}

function renderGame() {
    if (gameFinished) return;

    home.innerHTML = `
        <div class="game-screen">

            <div class="game-top">
                <button class="back-button" id="backButton">←</button>
                <div class="game-level">УРОВЕНЬ ${currentLevel}</div>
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
                                        left: ${1 + tile.x * 16.3}%;
                                        top: ${1 + tile.y * 12.2}%;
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
    if (gameFinished || resolving) return;

    const tile = board.find(item => item.id === id);

    if (!tile || !isFree(tile)) return;

    prepareAudio();
    playTileClick();

    tray.push(tile);
    tile.removed = true;

    const pair = tray.filter(item => item.type === tile.type);

    if (pair.length === 2) {
        resolving = true;

        playPairSound();

        const slots = document.querySelectorAll(".tray-slot");

        slots.forEach((slot, index) => {
            if (tray[index] && tray[index].type === tile.type) {
                slot.classList.add("matching");
            }
        });

        const hint = document.getElementById("gameHint");
        if (hint) hint.textContent = "✨ Пара найдена!";

        setTimeout(() => {
            tray = tray.filter(item => item.type !== tile.type);
            stars += 2;
            resolving = false;

            if (board.every(item => item.removed) && tray.length === 0) {
                winGame();
                return;
            }

            renderGame();
        }, 500);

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
    const types = {};

    freeTiles.forEach(tile => {
        types[tile.type] = (types[tile.type] || 0) + 1;
    });

    const match = freeTiles.find(tile => types[tile.type] >= 2);
    const hint = document.getElementById("gameHint");

    if (!hint) return;

    hint.textContent = match
        ? "✨ Ищи пару: " + tileImages[match.type].replace(".png", "")
        : "🌸 Выбери свободную плитку";
}

function mixBoard() {
    if (resolving) return;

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
    stopMusic();

    stars += 20;
    coins += 10;
    localStorage.setItem("zenCoins", coins);
    localStorage.setItem("zenStars", stars);

    currentLevel++;
    localStorage.setItem("zenLevel", currentLevel);

    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">🌸</div>
            <h1>ПОБЕДА!</h1>
            <p>Уровень пройден! Сад становится прекраснее.</p>
            <div class="result-reward">
                ⭐ +20 звёзд<br>
                🪙 +10 монет<br>
                🏮 УРОВЕНЬ ${currentLevel}
            </div>
            <button class="main-button" onclick="startGame()">
                СЛЕДУЮЩИЙ УРОВЕНЬ
            </button>
            <button class="back-button" onclick="location.reload()">
                В МЕНЮ
            </button>
        </div>
    `;
}
function loseGame() {
    gameFinished = true;
    stopMusic();

    home.innerHTML = `
        <div class="result-screen">
            <div class="result-decoration">🏮</div>
            <h1>НЕТ МЕСТА!</h1>
            <p>Пять ячеек заполнены.<br>Попробуй ещё раз.</p>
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
    .addEventListener("click", showGarden);

document.getElementById("shopButton")
    .addEventListener("click", () => {
        openDecorationShop();
    });

document.getElementById("settingsButton")
    .addEventListener("click", renderSettings);
