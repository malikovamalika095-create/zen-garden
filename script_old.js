const home = document.getElementById("homeScreen");

const startButton = document.getElementById("startButton");
const gardenButton = document.getElementById("gardenButton");
const shopButton = document.getElementById("shopButton");

function showScreen(title, description) {
    home.innerHTML = `
        <div class="top-bar">
            <div class="resource">⭐ 0</div>
            <div class="resource">🪙 0</div>
        </div>

        <h1 style="margin-top:100px;color:#ffe2a0">
            ${title}
        </h1>

        <p style="margin:30px;color:#e7bd72">
            ${description}
        </p>

        <button class="main-button" onclick="location.reload()">
            ← НАЗАД
        </button>
    `;
}

startButton.addEventListener("click", () => {
    showScreen(
        "УРОВЕНЬ 1",
        "Приготовься собирать китайские плитки!"
    );
});

gardenButton.addEventListener("click", () => {
    showScreen(
        "МОЙ САД 🌸",
        "Здесь ты будешь создавать свой китайский сад!"
    );
});

shopButton.addEventListener("click", () => {
    showScreen(
        "МАГАЗИН 🏮",
        "Здесь будут украшения за заработанные звёзды!"
    );
});
