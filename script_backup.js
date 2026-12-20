const game = document.querySelector(".game");

const symbols = ["🏮", "🌸", "🎋", "🐟"];

function startGame() {
    let tiles = [];

    symbols.forEach(symbol => {
        for (let i = 0; i < 3; i++) {
            tiles.push(symbol);
        }
    });

    tiles.sort(() => Math.random() - 0.5);

    let selected = [];
    let finished = false;

    game.innerHTML = `
        <div class="game-header">
            <h2>ZEN GARDEN</h2>
            <div class="counter">Уровень 1</div>
        </div>

        <p class="welcome">Собери три одинаковые плитки</p>

        <div class="board" id="board"></div>

        <p class="welcome">ТВОИ ЯЧЕЙКИ</p>
        <div class="slots" id="slots"></div>

        <p class="game-message" id="message">
            Удачи тебе!
        </p>

        <button class="back-button" onclick="startGame()">
            НАЧАТЬ ЗАНОВО
        </button>
    `;

    const board = document.getElementById("board");
    const slots = document.getElementById("slots");
    const message = document.getElementById("message");

    function drawSlots() {
        slots.innerHTML = "";

        for (let i = 0; i < 7; i++) {
            const slot = document.createElement("div");
            slot.className = "slot";
            slot.textContent = selected[i] || "";
            slots.appendChild(slot);
        }
    }

    function checkGame() {
        if (tiles.length === 0 && selected.length === 0) {
            finished = true;
            message.textContent = "🌸 УРОВЕНЬ ПРОЙДЕН!";
            return;
        }

        if (selected.length >= 7 ||
            (tiles.length === 0 && selected.length > 0)) {
            finished = true;
            message.textContent = "Попробуй ещё раз!";
        }
    }

    function chooseTile(symbol, button) {
        if (finished) return;

        selected.push(symbol);
        button.remove();

        const count = selected.filter(x => x === symbol).length;

        if (count === 3) {
            selected = selected.filter(x => x !== symbol);
            message.textContent = "✨ Отлично! Тройка собрана!";
        }

        drawSlots();
        checkGame();
    }

    tiles.forEach(symbol => {
        const button = document.createElement("button");
        button.className = "tile";
        button.textContent = symbol;

        button.addEventListener("click", () => {
            chooseTile(symbol, button);
        });

        board.appendChild(button);
    });

    drawSlots();
}

document.getElementById("playButton")
    .addEventListener("click", startGame);
