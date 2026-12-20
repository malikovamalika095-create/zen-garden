
function drawSakura() {
    return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bark" x2="1" y2="0">
        <stop stop-color="#392127"/>
        <stop offset=".5" stop-color="#94604d"/>
        <stop offset="1" stop-color="#45242a"/>
      </linearGradient>
      <radialGradient id="crown" cx=".35" cy=".2" r=".8">
        <stop stop-color="#fff1f5"/>
        <stop offset=".45" stop-color="#f6a9c8"/>
        <stop offset="1" stop-color="#a83c70"/>
      </radialGradient>
      <filter id="shade">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
    </defs>
    <ellipse cx="101" cy="186" rx="43" ry="7"
      fill="#35212a" opacity=".35" filter="url(#shade)"/>
    <path d="M75 185 Q96 166 94 143
      Q92 124 76 103 L84 98 Q101 114 106 129
      Q119 106 135 89 L141 95 Q116 127 113 149
      Q110 174 128 185 Q102 179 75 185Z"
      fill="url(#bark)" stroke="#48262b" stroke-width="2"/>
    <g fill="none" stroke="#674039" stroke-linecap="round">
      <path d="M100 141 Q74 103 43 75" stroke-width="9"/>
      <path d="M105 128 Q128 89 163 66" stroke-width="8"/>
      <path d="M100 120 Q92 77 101 42" stroke-width="7"/>
    </g>
    <path d="M16 77 Q4 56 26 44 Q24 22 53 24
      Q68 4 91 15 Q111 0 133 18 Q158 13 168 35
      Q195 43 183 65 Q199 88 171 99
      Q155 119 130 106 Q105 123 82 109
      Q56 119 42 100 Q17 102 16 77Z"
      fill="url(#crown)"/>
    <circle cx="123.4" cy="14.5" r="2.8" fill="#e77da8"/><circle cx="140.4" cy="67.1" r="3.8" fill="#f8b6cf"/><circle cx="100.9" cy="14.7" r="2.6" fill="#c85888"/><circle cx="86.5" cy="57.4" r="2.8" fill="#f8b6cf"/><circle cx="143.5" cy="28.1" r="3.3" fill="#ffd9e6"/><circle cx="72.5" cy="21.4" r="2.3" fill="#ffd9e6"/><circle cx="117.4" cy="93.5" r="4.2" fill="#c85888"/><circle cx="29.2" cy="41.6" r="3.9" fill="#ffd9e6"/><circle cx="113.0" cy="83.2" r="2.1" fill="#e77da8"/><circle cx="159.7" cy="99.5" r="3.1" fill="#fff0f4"/><circle cx="122.8" cy="48.8" r="3.1" fill="#e77da8"/><circle cx="128.6" cy="82.9" r="4.1" fill="#f8b6cf"/><circle cx="118.3" cy="29.3" r="4.2" fill="#e77da8"/><circle cx="93.7" cy="39.3" r="4.8" fill="#c85888"/><circle cx="52.9" cy="44.8" r="4.3" fill="#f8b6cf"/><circle cx="69.0" cy="39.0" r="2.6" fill="#c85888"/><circle cx="163.2" cy="43.8" r="4.0" fill="#fff0f4"/><circle cx="164.6" cy="76.9" r="2.4" fill="#e77da8"/><circle cx="57.4" cy="68.7" r="2.8" fill="#c85888"/><circle cx="88.0" cy="70.9" r="3.1" fill="#e77da8"/><circle cx="101.6" cy="21.2" r="2.1" fill="#f8b6cf"/><circle cx="41.7" cy="28.2" r="4.0" fill="#c85888"/><circle cx="26.7" cy="50.5" r="5.0" fill="#c85888"/><circle cx="58.2" cy="67.9" r="4.8" fill="#f8b6cf"/><circle cx="130.5" cy="66.2" r="2.8" fill="#ffd9e6"/><circle cx="34.7" cy="55.9" r="3.4" fill="#ffd9e6"/><circle cx="101.3" cy="22.7" r="3.9" fill="#c85888"/><circle cx="118.3" cy="27.4" r="4.3" fill="#c85888"/><circle cx="170.3" cy="72.5" r="3.5" fill="#f8b6cf"/><circle cx="155.7" cy="43.1" r="2.2" fill="#c85888"/><circle cx="97.6" cy="19.0" r="4.3" fill="#e77da8"/><circle cx="37.6" cy="60.0" r="3.6" fill="#ffd9e6"/><circle cx="104.6" cy="73.3" r="4.9" fill="#c85888"/><circle cx="142.9" cy="81.7" r="4.1" fill="#fff0f4"/><circle cx="89.6" cy="64.3" r="2.4" fill="#e77da8"/><circle cx="109.1" cy="71.4" r="2.0" fill="#f8b6cf"/><circle cx="54.5" cy="103.4" r="4.6" fill="#f8b6cf"/><circle cx="102.4" cy="40.1" r="3.5" fill="#c85888"/><circle cx="111.9" cy="59.7" r="4.4" fill="#fff0f4"/><circle cx="88.4" cy="54.8" r="3.4" fill="#f8b6cf"/><circle cx="129.1" cy="111.4" r="2.3" fill="#fff0f4"/><circle cx="138.3" cy="92.9" r="2.3" fill="#e77da8"/><circle cx="48.0" cy="57.3" r="3.3" fill="#ffd9e6"/><circle cx="93.7" cy="100.3" r="2.2" fill="#c85888"/><circle cx="32.4" cy="77.9" r="3.6" fill="#f8b6cf"/><circle cx="158.6" cy="28.8" r="3.5" fill="#e77da8"/><circle cx="81.6" cy="105.6" r="4.4" fill="#ffd9e6"/><circle cx="87.1" cy="108.7" r="5.0" fill="#c85888"/><circle cx="127.2" cy="61.2" r="2.6" fill="#e77da8"/><circle cx="178.7" cy="70.5" r="3.6" fill="#ffd9e6"/><circle cx="25.6" cy="71.0" r="3.5" fill="#c85888"/><circle cx="116.0" cy="80.2" r="2.7" fill="#f8b6cf"/><circle cx="174.2" cy="69.5" r="3.7" fill="#f8b6cf"/><circle cx="120.1" cy="54.3" r="3.8" fill="#c85888"/><circle cx="69.2" cy="38.3" r="4.0" fill="#ffd9e6"/><circle cx="56.1" cy="52.0" r="4.0" fill="#ffd9e6"/><circle cx="92.8" cy="105.8" r="4.8" fill="#f8b6cf"/><circle cx="93.0" cy="112.8" r="5.0" fill="#f8b6cf"/><circle cx="106.3" cy="63.1" r="2.4" fill="#ffd9e6"/><circle cx="78.1" cy="27.9" r="4.5" fill="#ffd9e6"/><circle cx="118.8" cy="111.7" r="4.0" fill="#f8b6cf"/><circle cx="128.2" cy="68.0" r="4.8" fill="#f8b6cf"/><circle cx="108.9" cy="39.5" r="3.8" fill="#ffd9e6"/><circle cx="50.2" cy="76.1" r="2.8" fill="#fff0f4"/><circle cx="58.2" cy="103.7" r="2.2" fill="#fff0f4"/><circle cx="72.0" cy="25.2" r="4.9" fill="#e77da8"/><circle cx="140.5" cy="67.7" r="3.3" fill="#f8b6cf"/><circle cx="132.1" cy="27.1" r="2.1" fill="#ffd9e6"/><circle cx="113.9" cy="27.0" r="2.4" fill="#ffd9e6"/><circle cx="77.3" cy="106.2" r="4.9" fill="#f8b6cf"/><circle cx="167.0" cy="33.2" r="2.7" fill="#f8b6cf"/><circle cx="75.4" cy="68.5" r="4.6" fill="#c85888"/><circle cx="141.9" cy="105.5" r="2.7" fill="#e77da8"/><circle cx="139.7" cy="45.6" r="4.8" fill="#e77da8"/><circle cx="60.8" cy="91.5" r="2.3" fill="#f8b6cf"/><circle cx="160.2" cy="34.5" r="4.4" fill="#fff0f4"/><circle cx="74.7" cy="94.9" r="4.6" fill="#e77da8"/><circle cx="71.1" cy="99.3" r="4.9" fill="#ffd9e6"/><circle cx="75.0" cy="63.4" r="4.0" fill="#c85888"/><circle cx="71.6" cy="14.8" r="4.6" fill="#ffd9e6"/><circle cx="60.6" cy="22.9" r="3.3" fill="#ffd9e6"/><circle cx="89.3" cy="111.4" r="2.3" fill="#c85888"/><circle cx="89.3" cy="64.5" r="4.4" fill="#e77da8"/><circle cx="77.2" cy="19.1" r="4.0" fill="#ffd9e6"/><circle cx="120.7" cy="79.0" r="2.4" fill="#ffd9e6"/><circle cx="101.2" cy="79.4" r="3.0" fill="#ffd9e6"/><circle cx="109.1" cy="31.4" r="4.0" fill="#fff0f4"/><circle cx="129.8" cy="103.2" r="3.8" fill="#ffd9e6"/><circle cx="84.2" cy="96.2" r="2.9" fill="#e77da8"/><circle cx="88.2" cy="70.6" r="4.0" fill="#fff0f4"/><circle cx="90.2" cy="80.2" r="3.5" fill="#e77da8"/><circle cx="126.7" cy="40.7" r="4.0" fill="#c85888"/><circle cx="72.3" cy="94.7" r="4.3" fill="#ffd9e6"/><circle cx="53.7" cy="32.1" r="2.1" fill="#e77da8"/><circle cx="181.3" cy="73.7" r="4.3" fill="#fff0f4"/><circle cx="85.6" cy="75.6" r="2.6" fill="#fff0f4"/><circle cx="99.1" cy="36.6" r="4.0" fill="#f8b6cf"/><circle cx="164.8" cy="90.6" r="2.7" fill="#c85888"/><circle cx="94.0" cy="68.3" r="4.8" fill="#f8b6cf"/><circle cx="92.7" cy="92.9" r="4.0" fill="#c85888"/><circle cx="116.0" cy="108.0" r="4.7" fill="#c85888"/><circle cx="152.9" cy="102.1" r="3.3" fill="#c85888"/><circle cx="90.9" cy="28.1" r="4.6" fill="#fff0f4"/><circle cx="59.5" cy="37.0" r="3.9" fill="#c85888"/><circle cx="97.4" cy="36.2" r="3.3" fill="#ffd9e6"/><circle cx="55.4" cy="45.9" r="4.7" fill="#f8b6cf"/><circle cx="39.2" cy="35.4" r="4.1" fill="#e77da8"/><circle cx="26.8" cy="53.2" r="3.6" fill="#fff0f4"/><circle cx="81.4" cy="89.7" r="4.8" fill="#f8b6cf"/><circle cx="159.9" cy="89.3" r="3.1" fill="#f8b6cf"/><circle cx="174.4" cy="42.2" r="3.2" fill="#fff0f4"/><circle cx="106.4" cy="86.2" r="4.4" fill="#e77da8"/><circle cx="98.0" cy="39.6" r="3.5" fill="#fff0f4"/><circle cx="72.5" cy="80.6" r="3.2" fill="#e77da8"/><circle cx="180.8" cy="65.9" r="4.7" fill="#c85888"/><circle cx="110.8" cy="14.7" r="3.9" fill="#e77da8"/><circle cx="161.6" cy="30.4" r="2.8" fill="#ffd9e6"/><circle cx="51.6" cy="45.0" r="4.3" fill="#fff0f4"/><circle cx="62.7" cy="108.1" r="3.3" fill="#f8b6cf"/><circle cx="95.0" cy="87.7" r="2.2" fill="#ffd9e6"/><circle cx="157.0" cy="74.8" r="2.7" fill="#fff0f4"/><circle cx="128.5" cy="69.0" r="2.7" fill="#ffd9e6"/><circle cx="144.8" cy="28.9" r="3.8" fill="#f8b6cf"/><circle cx="146.7" cy="28.5" r="2.9" fill="#c85888"/><circle cx="129.8" cy="108.8" r="3.2" fill="#e77da8"/><circle cx="28.8" cy="81.8" r="3.9" fill="#f8b6cf"/><circle cx="133.1" cy="42.5" r="4.1" fill="#f8b6cf"/><circle cx="149.8" cy="69.2" r="2.1" fill="#c85888"/><circle cx="88.0" cy="49.4" r="3.5" fill="#ffd9e6"/><circle cx="18.1" cy="54.4" r="3.5" fill="#fff0f4"/><circle cx="177.4" cy="76.2" r="4.5" fill="#e77da8"/><circle cx="89.2" cy="86.1" r="4.9" fill="#ffd9e6"/><circle cx="119.5" cy="104.9" r="4.3" fill="#fff0f4"/><circle cx="89.2" cy="85.8" r="2.8" fill="#e77da8"/><circle cx="164.1" cy="36.6" r="3.4" fill="#c85888"/><circle cx="128.3" cy="46.0" r="3.5" fill="#ffd9e6"/><circle cx="46.5" cy="33.4" r="4.4" fill="#ffd9e6"/><circle cx="63.0" cy="72.2" r="4.6" fill="#c85888"/><circle cx="30.4" cy="84.7" r="3.5" fill="#e77da8"/><circle cx="132.0" cy="77.2" r="3.5" fill="#f8b6cf"/><circle cx="31.6" cy="34.4" r="4.1" fill="#ffd9e6"/><circle cx="127.5" cy="49.3" r="3.7" fill="#ffd9e6"/><circle cx="87.5" cy="87.3" r="3.0" fill="#fff0f4"/><circle cx="61.5" cy="37.4" r="2.4" fill="#e77da8"/><circle cx="69.0" cy="87.0" r="4.9" fill="#e77da8"/><circle cx="48.2" cy="86.6" r="2.8" fill="#c85888"/><circle cx="180.1" cy="65.0" r="2.8" fill="#f8b6cf"/><circle cx="155.9" cy="41.9" r="3.1" fill="#ffd9e6"/><circle cx="18.4" cy="65.9" r="2.8" fill="#f8b6cf"/><circle cx="109.0" cy="82.4" r="2.4" fill="#fff0f4"/><circle cx="63.8" cy="60.4" r="3.0" fill="#f8b6cf"/><circle cx="58.4" cy="99.0" r="2.3" fill="#f8b6cf"/><circle cx="83.3" cy="19.5" r="3.9" fill="#f8b6cf"/><circle cx="41.5" cy="93.9" r="4.8" fill="#f8b6cf"/><circle cx="144.4" cy="73.2" r="4.4" fill="#e77da8"/><circle cx="146.3" cy="50.4" r="4.7" fill="#ffd9e6"/><circle cx="67.3" cy="74.7" r="3.8" fill="#f8b6cf"/><circle cx="51.5" cy="78.7" r="2.5" fill="#e77da8"/><circle cx="108.7" cy="27.8" r="3.2" fill="#c85888"/><circle cx="94.9" cy="15.3" r="2.9" fill="#ffd9e6"/><circle cx="134.1" cy="57.9" r="4.1" fill="#ffd9e6"/><circle cx="148.4" cy="75.1" r="4.0" fill="#e77da8"/><circle cx="87.4" cy="67.0" r="3.9" fill="#ffd9e6"/><circle cx="43.9" cy="43.1" r="4.2" fill="#c85888"/><circle cx="170.8" cy="56.4" r="3.4" fill="#ffd9e6"/><circle cx="133.6" cy="107.2" r="3.5" fill="#fff0f4"/><circle cx="89.5" cy="72.4" r="4.7" fill="#ffd9e6"/><circle cx="117.4" cy="14.6" r="2.7" fill="#c85888"/><circle cx="114.6" cy="14.1" r="4.3" fill="#ffd9e6"/><circle cx="112.8" cy="89.1" r="2.5" fill="#c85888"/><circle cx="125.5" cy="104.5" r="2.5" fill="#c85888"/><circle cx="89.2" cy="94.2" r="4.9" fill="#fff0f4"/><circle cx="74.5" cy="45.7" r="4.0" fill="#e77da8"/><circle cx="71.4" cy="82.1" r="2.9" fill="#fff0f4"/><circle cx="152.7" cy="67.6" r="3.4" fill="#ffd9e6"/><circle cx="58.4" cy="23.7" r="4.3" fill="#c85888"/><circle cx="162.1" cy="58.7" r="2.2" fill="#c85888"/><circle cx="76.8" cy="88.4" r="3.9" fill="#f8b6cf"/><circle cx="50.2" cy="67.5" r="4.8" fill="#fff0f4"/><circle cx="164.0" cy="61.0" r="2.1" fill="#c85888"/><circle cx="150.3" cy="83.7" r="2.9" fill="#f8b6cf"/><circle cx="108.8" cy="21.4" r="5.0" fill="#f8b6cf"/><circle cx="93.5" cy="23.9" r="4.5" fill="#fff0f4"/><circle cx="172.7" cy="41.5" r="4.1" fill="#fff0f4"/><circle cx="56.9" cy="67.7" r="3.2" fill="#c85888"/>
    </svg>`;
}
function openDecorationShop() {
    home.innerHTML = `
        <div class="result-screen">
            <h1>🏮 МАГАЗИН САДА</h1>
            <p>🪙 Монетки: ${coins}</p>

            <div style="background:#39131c; border:2px solid #d5ad55; border-radius:20px; padding:15px; margin:15px;">
                <div style="width:160px; margin:auto;">
                    ${drawSakura()}
                </div>

                <h2 style="color:#ffb5d5;">🌸 Розовая сакура</h2>
                <p>Цветущее дерево для твоего сада</p>
                <p>Цена: 🪙 10</p>

                <button class="main-button" id="buySakura">
                    КУПИТЬ
                </button>
            </div>

            <button class="main-button" id="backToGarden">
                ← В САД
            </button>
        </div>
    `;

    setupSakuraPurchase();
    document.getElementById("backToGarden")
        .onclick = showGarden;
}

function placeSakura() {
    if (localStorage.getItem("zenSakuraHidden") === "yes") return;
    const garden = document.querySelector(".garden-landscape");
    if (!garden || localStorage.getItem("zenSakura") !== "yes") return;

    const tree = document.createElement("div");
    tree.innerHTML = drawSakura();
    tree.style.cssText = `
        position:absolute;
        width:30%;
        left:35%;
        top:45%;
        z-index:2;
        pointer-events:none;
    `;
    garden.appendChild(tree);
}

function setupSakuraPurchase() {
    const button = document.getElementById("buySakura");
    if (!button) return;

    if (localStorage.getItem("zenSakura") === "yes") {
        button.textContent = "✓ КУПЛЕНО";
        button.disabled = true;
        return;
    }

    button.onclick = () => {
        if (coins < 10) {
            button.textContent = "МАЛО МОНЕТОК";
            return;
        }

        coins -= 10;
        localStorage.setItem("zenCoins", coins);
        localStorage.setItem("zenSakura", "yes");

        button.textContent = "✓ КУПЛЕНО";
        button.disabled = true;
    };
}

function openGardenInventory() {
    const owned = localStorage.getItem("zenSakura") === "yes";

    home.innerHTML = `
        <div class="result-screen">
            <h1>🌸 МОИ УКРАШЕНИЯ</h1>

            ${owned ? `
                <div style="background:#39131c; border:2px solid #d5ad55; border-radius:20px; padding:15px; margin:15px;">
                    <div style="width:160px; margin:auto;">
                        ${drawSakura()}
                    </div>
                    <h2>Розовая сакура</h2>
                    <p>✓ Куплено</p>
                    <button class="main-button" id="toggleSakura">
                        ${localStorage.getItem("zenSakuraHidden") === "yes" ? "ПОСТАВИТЬ В САД" : "УБРАТЬ ИЗ САДА"}
                    </button>
                </div>
            ` : `
                <p>У тебя пока нет украшений 🌱</p>
                <p>Купи первое украшение в магазине.</p>
            `}

            <button class="main-button" id="inventoryBack">← В САД</button>
        </div>
    `;

    document.getElementById("inventoryBack").onclick = showGarden;

    const toggle = document.getElementById("toggleSakura");
    if (toggle) {
        toggle.onclick = () => {
            const hidden = localStorage.getItem("zenSakuraHidden") === "yes";
            localStorage.setItem("zenSakuraHidden", hidden ? "no" : "yes");
            showGarden();
        };
    }
}
