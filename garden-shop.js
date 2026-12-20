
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
    coins = Number(localStorage.getItem("zenCoins")) || 0;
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

const newDecorations = [
    {id:"lantern", name:"🏮 Китайский фонарик", price:15, icon:"🏮", x:15, y:30},
    {id:"bamboo", name:"🎋 Бамбук", price:20, icon:"🎋", x:5, y:42},
    {id:"pond", name:"🪷 Пруд с лотосами", price:30, icon:"🪷", x:32, y:70},
    {id:"bridge", name:"🌉 Мостик", price:40, icon:"🌉", x:48, y:58},
    {id:"gate", name:"⛩️ Красные ворота", price:50, icon:"⛩️", x:60, y:20}
];

function decorationCard(d) {
    return `
    <div style="background:#39131c;border:2px solid #d5ad55;border-radius:20px;padding:15px;margin:15px;">
        <div style="font-size:75px;">${d.icon}</div>
        <h2 style="color:#ffb5d5;">${d.name}</h2>
        <p>🪙 ${d.price}</p>
        <button class="main-button" id="buy_${d.id}">
        ${localStorage.getItem("decor_"+d.id)==="yes"?"✓ КУПЛЕНО":"КУПИТЬ"}
        </button>
    </div>`;
}

function openDecorationShop() {
    coins = Number(localStorage.getItem("zenCoins")) || 0;
    home.innerHTML = `
    <div class="result-screen">
        <h1>🏮 МАГАЗИН САДА</h1>
        <p>🪙 Монетки: ${coins}</p>
        ${decorationCard({id:"sakura",name:"🌸 Розовая сакура",price:10,icon:"🌸"})}
        ${newDecorations.map(decorationCard).join("")}
        <button class="main-button" id="shopBack">← НАЗАД</button>
    </div>`;

    const sakura = document.getElementById("buy_sakura");
    if(localStorage.getItem("zenSakura")==="yes") {
        sakura.textContent="✓ КУПЛЕНО";
        sakura.disabled=true;
    } else {
        sakura.onclick=()=>{
            if(coins<10){sakura.textContent="МАЛО МОНЕТОК";return;}
            coins-=10;
            localStorage.setItem("zenCoins",coins);
            localStorage.setItem("zenSakura","yes");
            openDecorationShop();
        };
    }

    newDecorations.forEach(d=>{
        const b=document.getElementById("buy_"+d.id);
        const key="decor_"+d.id;
        b.disabled=localStorage.getItem(key)==="yes";
        b.onclick=()=>{
            if(localStorage.getItem(key)==="yes") return;
            if(coins<d.price){b.textContent="МАЛО МОНЕТОК";return;}
            coins-=d.price;
            localStorage.setItem("zenCoins",coins);
            localStorage.setItem(key,"yes");
            openDecorationShop();
        };
    });
    document.getElementById("shopBack").onclick=openGardenInventory;
}

function openGardenInventory() {
    const owned = newDecorations.filter(d =>
        localStorage.getItem("decor_" + d.id) === "yes"
    );

    const sakura = localStorage.getItem("zenSakura") === "yes";

    home.innerHTML = `
    <div class="result-screen">
        <h1>🌸 МОИ УКРАШЕНИЯ</h1>
        <p>🪙 Монетки: ${coins}</p>

        ${sakura ? `
            <h2>🌸 Розовая сакура</h2>
            <button class="main-button" id="toggleSakura">
                ${localStorage.getItem("zenSakuraHidden") === "yes"
                    ? "ПОСТАВИТЬ" : "УБРАТЬ"}
            </button>
        ` : ""}

        ${owned.map(d => `
            <div style="background:#39131c;border:2px solid #d5ad55;border-radius:20px;padding:15px;margin:12px;">
                <div style="font-size:65px;">${d.icon}</div>
                <h2>${d.name}</h2>
                <button class="main-button" id="toggle_${d.id}">
                    ${localStorage.getItem("hidden_" + d.id) === "yes"
                        ? "ПОСТАВИТЬ В САД" : "УБРАТЬ ИЗ САДА"}
                </button>
            </div>
        `).join("")}

        ${!sakura && !owned.length ? "<p>Пока нет украшений 🌱</p>" : ""}

        <button class="main-button" id="goShop">🏮 МАГАЗИН</button>
        <button class="main-button" id="goGarden">← В САД</button>
    </div>`;

    document.getElementById("goShop").onclick = openDecorationShop;
    document.getElementById("goGarden").onclick = showGarden;

    const s = document.getElementById("toggleSakura");
    if (s) s.onclick = () => {
        const hidden = localStorage.getItem("zenSakuraHidden") === "yes";
        localStorage.setItem("zenSakuraHidden", hidden ? "no" : "yes");
        openGardenInventory();
    };

    owned.forEach(d => {
        document.getElementById("toggle_" + d.id).onclick = () => {
            const key = "hidden_" + d.id;
            const hidden = localStorage.getItem(key) === "yes";
            localStorage.setItem(key, hidden ? "no" : "yes");
            openGardenInventory();
        };
    });
}

function openGardenInventory() {
    const owned = newDecorations.filter(d =>
        localStorage.getItem("decor_" + d.id) === "yes"
    );

    const sakura = localStorage.getItem("zenSakura") === "yes";

    home.innerHTML = `
    <div class="result-screen">
        <h1>🌸 МОИ УКРАШЕНИЯ</h1>
        <p>🪙 Монетки: ${coins}</p>

        ${sakura ? `
            <h2>🌸 Розовая сакура</h2>
            <button class="main-button" id="toggleSakura">
                ${localStorage.getItem("zenSakuraHidden") === "yes"
                    ? "ПОСТАВИТЬ" : "УБРАТЬ"}
            </button>
        ` : ""}

        ${owned.map(d => `
            <div style="background:#39131c;border:2px solid #d5ad55;border-radius:20px;padding:15px;margin:12px;">
                <div style="font-size:65px;">${d.icon}</div>
                <h2>${d.name}</h2>
                <button class="main-button" id="toggle_${d.id}">
                    ${localStorage.getItem("hidden_" + d.id) === "yes"
                        ? "ПОСТАВИТЬ В САД" : "УБРАТЬ ИЗ САДА"}
                </button>
            </div>
        `).join("")}

        ${!sakura && !owned.length ? "<p>Пока нет украшений 🌱</p>" : ""}

        <button class="main-button" id="goShop">🏮 МАГАЗИН</button>
        <button class="main-button" id="goGarden">← В САД</button>
    </div>`;

    document.getElementById("goShop").onclick = openDecorationShop;
    document.getElementById("goGarden").onclick = showGarden;

    const s = document.getElementById("toggleSakura");
    if (s) s.onclick = () => {
        const hidden = localStorage.getItem("zenSakuraHidden") === "yes";
        localStorage.setItem("zenSakuraHidden", hidden ? "no" : "yes");
        openGardenInventory();
    };

    owned.forEach(d => {
        document.getElementById("toggle_" + d.id).onclick = () => {
            const key = "hidden_" + d.id;
            const hidden = localStorage.getItem(key) === "yes";
            localStorage.setItem(key, hidden ? "no" : "yes");
            openGardenInventory();
        };
    });
}

function drawLantern() {
    return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="lanternRed">
        <stop stop-color="#ffdc72"/>
        <stop offset=".45" stop-color="#ff4934"/>
        <stop offset="1" stop-color="#850e20"/>
      </radialGradient>
      <filter id="lanternGlow">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <circle cx="100" cy="90" r="68"
      fill="#ffb332" opacity=".35" filter="url(#lanternGlow)"/>

    <path d="M100 0 V27" stroke="#d8ad55" stroke-width="4"/>

    <rect x="72" y="24" width="56" height="13"
      rx="5" fill="#d6a23e" stroke="#71371c" stroke-width="3"/>

    <ellipse cx="100" cy="83" rx="66" ry="49"
      fill="url(#lanternRed)" stroke="#791824" stroke-width="3"/>

    <g fill="none" stroke="#ffbb65" stroke-width="2" opacity=".8">
      <ellipse cx="100" cy="83" rx="43" ry="48"/>
      <ellipse cx="100" cy="83" rx="19" ry="48"/>
      <path d="M39 70 Q100 52 161 70"/>
      <path d="M39 96 Q100 113 161 96"/>
    </g>

    <rect x="74" y="127" width="52" height="11"
      rx="4" fill="#e8b84e" stroke="#8c481e" stroke-width="2"/>

    <path d="M100 138 V151" stroke="#e8b84e" stroke-width="5"/>

    <g stroke="#c92928" stroke-width="4" stroke-linecap="round">
      <path d="M92 152 L86 186"/>
      <path d="M96 152 L94 190"/>
      <path d="M100 152 V193"/>
      <path d="M104 152 L106 190"/>
      <path d="M108 152 L114 186"/>
    </g>

    <circle cx="100" cy="151" r="7" fill="#e9b64d"/>
    </svg>`;
}

function drawDecoration(id) {
    if (id === "lantern") return drawLantern();
    const d = newDecorations.find(item => item.id === id);
    return d ? `<div style="font-size:75px">${d.icon}</div>` : "";
}

const originalPlaceSakura = placeSakura;

placeSakura = function() {
    originalPlaceSakura();

    const garden = document.querySelector(".garden-landscape");
    if (!garden) return;

    newDecorations.forEach(d => {
        if (localStorage.getItem("decor_" + d.id) !== "yes") return;
        if (localStorage.getItem("hidden_" + d.id) === "yes") return;

        const item = document.createElement("div");
        item.innerHTML = drawDecoration(d.id);
        item.style.cssText = `
            position:absolute;
            left:${d.x}%;
            top:${d.y}%;
            width:22%;
            z-index:3;
            pointer-events:none;
        `;
        garden.appendChild(item);
    });

    if (localStorage.getItem("zenSakura") === "yes" ||
        newDecorations.some(d =>
            localStorage.getItem("decor_" + d.id) === "yes"
        )) {
        const message = garden.querySelector(".garden-empty-message");
        if (message) message.style.display = "none";
    }
};

function drawExtraDecoration(id) {
    const art = {
        bamboo: `
        <g stroke="#315c29" stroke-width="9" stroke-linecap="round">
        <path d="M75 185 L56 35 M98 185 L100 15 M120 185 L144 40"/>
        </g>
        <g stroke="#91b94b" stroke-width="3">
        <path d="M73 165 L66 65 M99 160 L101 30 M123 155 L140 55"/>
        </g>
        <g fill="#579b39">
        <ellipse cx="46" cy="50" rx="26" ry="7" transform="rotate(30 46 50)"/>
        <ellipse cx="122" cy="36" rx="25" ry="7" transform="rotate(-35 122 36)"/>
        <ellipse cx="155" cy="68" rx="24" ry="8" transform="rotate(-30 155 68)"/>
        <ellipse cx="75" cy="90" rx="23" ry="7" transform="rotate(25 75 90)"/>
        </g>`,
        pond: `
        <ellipse cx="100" cy="145" rx="92" ry="43" fill="#817c69"/>
        <ellipse cx="100" cy="139" rx="83" ry="34" fill="#479da5"/>
        <path d="M35 135 Q85 110 150 131" fill="none" stroke="#a3e4db" stroke-width="4"/>
        <g fill="#4d853c">
        <ellipse cx="62" cy="148" rx="19" ry="9"/>
        <ellipse cx="130" cy="151" rx="21" ry="10"/>
        </g>
        <g fill="#f49bc4" stroke="#bc568c" stroke-width="1">
        <path d="M61 145 Q37 129 51 119 Q62 124 64 135 Q65 116 73 117 Q84 132 61 145Z"/>
        <path d="M130 148 Q108 132 119 122 Q130 126 131 137 Q138 117 146 125 Q152 138 130 148Z"/>
        </g>`,
        bridge: `
        <path d="M10 165 Q100 35 190 165 L180 181 Q100 70 20 181Z"
        fill="#b83227" stroke="#74221e" stroke-width="4"/>
        <path d="M15 133 Q100 10 185 133" fill="none" stroke="#e35b36" stroke-width="9"/>
        <g stroke="#b83227" stroke-width="7">
        <path d="M25 121 V160 M55 86 V124 M100 65 V105 M145 86 V124 M175 121 V160"/>
        </g>
        <path d="M12 130 Q100 8 188 130" fill="none" stroke="#e8b64e" stroke-width="3"/>`,
        gate: `
        <g fill="#b32923" stroke="#73211c" stroke-width="3">
        <rect x="36" y="58" width="17" height="128" rx="3"/>
        <rect x="147" y="58" width="17" height="128" rx="3"/>
        <rect x="28" y="76" width="144" height="16"/>
        <rect x="23" y="43" width="154" height="18"/>
        </g>
        <path d="M5 38 Q30 43 48 20 L152 20 Q170 43 195 38
        L180 55 Q100 44 20 55Z" fill="#344b45" stroke="#d4aa4f" stroke-width="4"/>
        <g fill="#d5aa57">
        <rect x="29" y="180" width="31" height="9"/>
        <rect x="140" y="180" width="31" height="9"/>
        </g>`
    };
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${art[id] || ""}</svg>`;
}

const previousDrawDecoration = drawDecoration;

drawDecoration = function(id) {
    if (["bamboo","pond","bridge","gate"].includes(id)) {
        return drawExtraDecoration(id);
    }
    return previousDrawDecoration(id);
};

decorationCard = function(d) {
    const owned = d.id === "sakura"
        ? localStorage.getItem("zenSakura") === "yes"
        : localStorage.getItem("decor_" + d.id) === "yes";

    const art = d.id === "sakura"
        ? drawSakura()
        : drawDecoration(d.id);

    return `
    <div style="background:#39131c;border:2px solid #d5ad55;border-radius:20px;padding:15px;margin:15px;">
        <div style="width:160px;margin:auto;">${art}</div>
        <h2 style="color:#ffb5d5;">${d.name}</h2>
        <p>🪙 ${d.price}</p>
        <button class="main-button" id="buy_${d.id}" ${owned ? "disabled" : ""}>
            ${owned ? "✓ КУПЛЕНО" : "КУПИТЬ"}
        </button>
    </div>`;
};
