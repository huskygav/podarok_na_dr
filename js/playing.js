let gameType = '';
let catcherInterval;
let racingGameActive = false;

// гача
const gacha5StarLimited = [
    { name: "Аглая", image: "src/5star/Aglaea Splash Art.png", description: "Описание" },
    { name: "Анакса", image: "src/5star/Anaxa Splash Art.png", description: "Описание" },
    { name: "Аргенти", image: "src/5star/Argenti Splash Art.png", description: "Описание" },
    { name: "Черный Лебедь", image: "src/5star/Black Swan Splash Art.png", description: "Описание" },
    { name: "Блэйд", image: "src/5star/Blade Splash Art.png", description: "Описание" },
    { name: "Кирена", image: "src/5star/Cyrene Splash Art.png", description: "Описание" },
    { name: "Имбибитор", image: "src/5star/Dan Heng - Imbibitor Lunae Splash Art.png", description: "Описание" },
    { name: "Темень", image: "src/5star/Evernight Splash Art.png", description: "Описание" },
    { name: "Фэйсяо", image: "src/5star/Feixiao Splash Art.png", description: "Описание" },
    { name: "Хохо", image: "src/5star/Huohuo Splash Art.png", description: "Описание" },
    { name: "Цзинь Юань", image: "src/5star/Jing Yuan Splash Art.png", description: "Описание" },
    { name: "Цзинлю", image: "src/5star/Jingliu Splash Art.png", description: "Описание" },
    { name: "Кафка", image: "src/5star/Kafka Splash Art.png", description: "Описание" },
    { name: "Фаенон", image: "src/5star/Phainon Splash Art.png", description: "Описание" },
    { name: "Робин", image: "src/5star/Robin Splash Art_partial.png", description: "Описание" },
    { name: "Жуань Мэй", image: "src/5star/Ruan Mei Splash Art.png", description: "Описание." },
    { name: "Искра", image: "src/5star/Sparkle Splash Art.png", description: "Описание" },
    { name: "Искорка", image: "src/5star/Sparxie Splash Art.png", description: "Описание" },
    { name: "Саня", image: "src/5star/Sunday Splash Art.png", description: "Описание" },
    { name: "Герта", image: "src/5star/The Herta Splash Art.png", description: "Описание" },
    { name: "Топаз", image: "src/5star/Topaz & Numby Splash Art.png", description: "Описание" },
];

const gacha5StarStandard = [
    { name: "Байлу", image: "src/5star/standart/Bailu Splash Art.png", description: "Описание" },
    { name: "Клара", image: "src/5star/standart/Clara Splash Art.png", description: "Описание" },
    { name: "Фу Сюань", image: "src/5star/standart/Fu Xuan Splash Art.png", description: "Описание" },
    { name: "Гепард", image: "src/5star/standart/Gepard Splash Art.png", description: "Описание" },
    { name: "Химеко", image: "src/5star/standart/Himeko Splash Art.png", description: "Описание" },
    { name: "Вельт", image: "src/5star/standart/Welt Splash Art.png", description: "Описание" },
    { name: "Яньцинь", image: "src/5star/standart/Yanqing Splash Art.png", description: "Описание" },
];

const gacha4Star = [
    { name: "Аста", image: "src/4star/Asta Splash Art.png", description: "Описание" },
    { name: "Галлагер", image: "src/4star/Gallagher Splash Art.png", description: "Описание" },
    { name: "Гуйнафень", image: "src/4star/Guinaifen Splash Art.png", description: "Описание" },
    { name: "Ханья", image: "src/4star/Hanya Splash Art.png", description: "Описание" },
    { name: "Герта (маленькая)", image: "src/4star/Herta Splash Art.png", description: "Описание" },
    { name: "Лука", image: "src/4star/Luka Splash Art.png", description: "Описание" },
    { name: "Рысь", image: "src/4star/Lynx Splash Art.png", description: "Описание" },
    { name: "Миша", image: "src/4star/Misha Splash Art.png", description: "Описание" },
    { name: "я это не напишу на русском", image: "src/4star/Qingque Splash Art.png", description: "Описание" },
    { name: "Сушанг", image: "src/4star/Sushang Splash Art.png", description: "Описание" },
    { name: "Тиньюнь", image: "src/4star/Tingyun Splash Art.png", description: "Описание" },
    { name: "хз", image: "src/4star/Xueyi Splash Art.png", description: "Описание" },
    { name: "Юконг", image: "src/4star/Yukong Splash Art.png", description: "Описание" },
];

const gacha3Star = Object.keys(foodData).map(key => ({ ...foodData[key], id: key }));

let gachaPity5 = 0;
let gachaPity4 = 0;
let gacha5050 = true; // true - 50/50, false - 100% лимитный

function startGame(type) {
    gameType = type;
    document.getElementById('game-menu').classList.add('d-none');
    document.getElementById(`game-${type}`).classList.remove('d-none');
    
    if (type === 'catcher') {
        startCatcherGame();
    } else if (type === 'clicker') {
        startClickerGame();
    } else if (type === 'racing') {
        startRacingGame();
    } else if (type === 'casino') {
        startCasinoGame();
    } else if (type === 'gacha') {
        startGachaGame();
    }
}

function backToMenu() {
    if (catcherInterval) clearInterval(catcherInterval);
    racingGameActive = false;
    document.getElementById(`game-${gameType}`).classList.add('d-none');
    document.getElementById('game-menu').classList.remove('d-none');
    gameType = '';
}

function spawnHeart(e) {
    const heart = document.createElement('div');
    heart.className = 'heart-effect';
    heart.textContent = '❤️';
    
    const x = e.clientX || (e.touches && e.touches[0].clientX) || window.innerWidth / 2;
    const y = e.clientY || (e.touches && e.touches[0].clientY) || window.innerHeight / 2;
    
    heart.style.left = (x - 20) + 'px';
    heart.style.top = (y - 20) + 'px';
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

function startClickerGame() {
    const targets = document.querySelectorAll('.konig-target');
    targets.forEach(target => {
        target.onclick = (e) => {
            replenishNeed('play', 2);
            earnMoney(1);
            spawnHeart(e);
            target.style.transform = 'scale(1.2)';
            setTimeout(() => target.style.transform = 'scale(1)', 100);
        };
    });
}

function startCatcherGame() {
    const target = document.getElementById('catcher-target');
    const area = target.parentElement;
    
    function move() {
        const maxX = area.clientWidth - target.clientWidth;
        const maxY = area.clientHeight - target.clientHeight;
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        target.style.left = newX + 'px';
        target.style.top = newY + 'px';
    }
    
    move();
    catcherInterval = setInterval(move, 800);

    target.onclick = (e) => {
        e.stopPropagation();
        replenishNeed('play', 5);
        earnMoney(5);
        spawnHeart(e);
        
        target.style.transform = 'scale(1.5)';
        setTimeout(() => {
            target.style.transform = 'scale(1)';
            move();
        }, 100);
    };
}

// ЛОГИКА ГОНОК
function startRacingGame() {
    const canvas = document.getElementById('racing-canvas');
    const ctx = canvas.getContext('2d');
    const carWrapper = document.getElementById('car-wrapper');
    const distanceDisplay = document.getElementById('distance-val');
    
    racingGameActive = true;
    let distance = 0;
    let speed = 0;
    let rotation = 0;
    let rotationVel = 0;
    let carY = 0;
    let carYVel = 0;
    
    const groundHeight = 80;
    const gravity = 0.5;
    const friction = 0.98;
    
    // Генерация холмов
    let hills = [];
    for(let i=0; i<1000; i++) {
        hills.push({
            x: i * 200,
            h: Math.random() * 70 
        });
    }

    // Обработка клавиш 
    let keys = {};
    window.onkeydown = (e) => {
        const key = e.key.toLowerCase();
        // Поддержка D (В) и S (Ы)
        if (key === 'd' || key === 'в') keys['d'] = true;
        if (key === 's' || key === 'ы') keys['s'] = true;
    };
    window.onkeyup = (e) => {
        const key = e.key.toLowerCase();
        if (key === 'd' || key === 'в') keys['d'] = false;
        if (key === 's' || key === 'ы') keys['s'] = false;
    };

    function getGroundHeight(x) {
        let hillIdx = Math.floor(x / 200);
        let hillX = x % 200;
        let h1 = hills[hillIdx].h;
        let h2 = hills[hillIdx+1].h;
        return h1 + (h2 - h1) * (hillX / 200);
    }

    function update() {
        if (!racingGameActive) return;

        if (keys['d']) speed += 0.2;
        if (keys['s']) speed *= 0.9;
        
        speed *= friction;
        distance += speed;
        
        let currentX = distance + 100;
        let targetY = getGroundHeight(currentX);
        let nextY = getGroundHeight(currentX + 10);
        let targetRotation = Math.atan2(nextY - targetY, 10);
        
        if (carY >= targetY - 2) {
            carY = targetY;
            carYVel = 0;
            rotation += (targetRotation - rotation) * 0.1;
            if (speed > 5 && targetRotation < -0.1) {
                carYVel = -speed * 0.5;
            }
        } else {
            carYVel += gravity;
            carY += carYVel;
            rotation += speed * 0.01; 
        }

        if (Math.abs(rotation) > 1.5) {
            gameOver();
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#4d3319';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        for(let x=0; x<canvas.width; x+=5) {
            let worldX = distance + x;
            let h = getGroundHeight(worldX);
            ctx.lineTo(x, canvas.height - groundHeight - h);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.fill();

        carWrapper.style.transform = `translateY(${-carY}px) rotate(${rotation}rad)`;
        distanceDisplay.textContent = Math.floor(distance / 10);

        requestAnimationFrame(update);
    }

    function gameOver() {
        racingGameActive = false;
        let reward = Math.floor(distance / 50);
        earnMoney(reward);
        replenishNeed('play', Math.min(reward, 20));
        alert(`Вы перевернулись!\nПройдено: ${Math.floor(distance/10)}м\nНаграда: ${reward} 💰`);
        backToMenu();
    }

    function updateRacingAccessories() {
        const equipped = JSON.parse(localStorage.getItem('konig_equipped')) || {};
        const container = document.getElementById('equipped-racing-container');
        if (!container) return;

        container.innerHTML = '';
        
        // Порядок слоев: тело -> одежда -> шляпа -> очки -> лицо
        const slotPriority = ['body', 'clothes', 'hat', 'glasses', 'face'];
        
        slotPriority.forEach(slot => {
            const id = equipped[slot];
            if (id && accessoryData[id]) {
                const data = accessoryData[id];
                const img = document.createElement('img');
                img.src = data.img;
                img.className = `accessory-img layer-${slot}`;
                img.alt = data.name;
                container.appendChild(img);
            }
        });
    }

    updateRacingAccessories();
    update();
}

// ЛОГИКА КАЗИНО
function startCasinoGame() {
    const symbols = ['🍒', '🍋', '🔔', '💎', '7️⃣'];
    const spinBtn = document.getElementById('casino-spin');
    const betInput = document.getElementById('casino-bet');
    
    spinBtn.onclick = () => {
        const bet = parseInt(betInput.value);
        if (isNaN(bet) || bet <= 0) {
            alert('Введите корректную ставку!');
            return;
        }
        
        // Снимаем ставку (разрешаем уходить в минус)
        money -= bet;
        updateMoneyDisplay();
        
        spinBtn.disabled = true;
        
        let spins = 0;
        const interval = setInterval(() => {
            document.getElementById('slot-1').textContent = symbols[Math.floor(Math.random() * symbols.length)];
            document.getElementById('slot-2').textContent = symbols[Math.floor(Math.random() * symbols.length)];
            document.getElementById('slot-3').textContent = symbols[Math.floor(Math.random() * symbols.length)];
            
            spins++;
            if (spins > 20) {
                clearInterval(interval);
                spinBtn.disabled = false;
                checkCasinoWin(bet);
            }
        }, 50);
    };
}

// гача
function startGachaGame() {
    document.getElementById('gacha-spin-1').onclick = () => spinGacha(1);
    document.getElementById('gacha-spin-10').onclick = () => spinGacha(10);
}

function spinGacha(count) {
    const cost = count * 10;
    if (money < cost) {
        alert('Недостаточно монет!');
        return;
    }

    let moneyChange = -cost;
    const results = [];
    for (let i = 0; i < count; i++) {
        results.push(getGachaDrop());
    }

    const gachaInventory = JSON.parse(localStorage.getItem('gach-inventory')) || [];
    const mainInventory = JSON.parse(localStorage.getItem('konig_inventory')) || { food: {}, accessories: [] };

    results.forEach(item => {
        if (item.image) { // Это персонаж
            const isDuplicate = gachaInventory.find(i => i.name === item.name);
            if (isDuplicate) {
                let compensation = 0;
                if (gacha5StarLimited.find(i => i.name === item.name) || gacha5StarStandard.find(i => i.name === item.name)) {
                    compensation = 50;
                } else if (gacha4Star.find(i => i.name === item.name)) {
                    compensation = 10;
                }
                moneyChange += compensation;
                alert(`Вы получили дубликат ${item.name} и получили ${compensation} монет компенсации!`);
            } else {
                gachaInventory.push(item);
            }
        } else { // Это еда
            mainInventory.food[item.id] = (mainInventory.food[item.id] || 0) + 1;
        }
    });

    // Применяем все изменения и сохраняем
    money += moneyChange;
    localStorage.setItem('konig_money', money);
    localStorage.setItem('gach-inventory', JSON.stringify(gachaInventory));
    localStorage.setItem('konig_inventory', JSON.stringify(mainInventory));
    updateMoneyDisplay();

    playGachaAnimation(results);
}

let gachaAnimationTimers = [];

function playGachaAnimation(results) {
    const container = document.getElementById('gacha-animation-container');
    const skipBtn = document.getElementById('gacha-skip');
    container.innerHTML = ''; // Очищаем контейнер
    skipBtn.classList.remove('d-none');

    // Отменяем предыдущие таймеры
    gachaAnimationTimers.forEach(timer => clearTimeout(timer));
    gachaAnimationTimers = [];

    let delay = 0;
    results.forEach(item => {
        const timer = setTimeout(() => {
            let rarity = 3;
            if (gacha4Star.find(i => i.name === item.name)) rarity = 4;
            if (gacha5StarLimited.find(i => i.name === item.name) || gacha5StarStandard.find(i => i.name === item.name)) rarity = 5;

            // Анимация звезд
            let starsHTML = '';
            for (let i = 0; i < rarity; i++) {
                starsHTML += '<span class="gacha-star">⭐</span>';
            }
            container.innerHTML = `<div class="gacha-stars-container">${starsHTML}</div>`;

            // Показываем предмет после звезд
            setTimeout(() => {
                const itemDiv = document.createElement('div');
                itemDiv.className = `gacha-item rarity-${rarity}`;
                
                if (item.image) {
                    itemDiv.innerHTML = `<img src="${item.image}" class="img-fluid" style="max-height: 250px;">`;
                } else {
                    itemDiv.innerHTML = `<h5>${item.icon} ${item.name}</h5>`;
                }

                container.innerHTML = ''; // Показываем по одному
                container.appendChild(itemDiv);
            }, 1000);

        }, delay);
        gachaAnimationTimers.push(timer);
        delay += 2000; // Задержка между показами (звезды + предмет)
    });

    // Скрываем кнопку "Пропустить" после завершения анимации
    const totalAnimationTime = delay;
    const finalTimer = setTimeout(() => {
        skipBtn.classList.add('d-none');
        updateGachaPity();
        saveGachaState();
    }, totalAnimationTime);
    gachaAnimationTimers.push(finalTimer);

    skipBtn.onclick = () => {
        gachaAnimationTimers.forEach(timer => clearTimeout(timer));
        gachaAnimationTimers = [];
        container.innerHTML = '';
        results.forEach(item => {
            let rarity = 3;
            if (gacha4Star.find(i => i.name === item.name)) rarity = 4;
            if (gacha5StarLimited.find(i => i.name === item.name) || gacha5StarStandard.find(i => i.name === item.name)) rarity = 5;

            const itemDiv = document.createElement('div');
            itemDiv.className = 'gacha-item-skipped';
            
            if (item.image) {
                itemDiv.innerHTML += `<img src="${item.image}" class="img-fluid" style="max-width: 100px; display: inline-block;">`;
            } else {
                itemDiv.innerHTML += `<span>${item.icon} ${item.name}</span>`;
            }
            container.appendChild(itemDiv);
        });
        skipBtn.classList.add('d-none');
        updateGachaPity();
        saveGachaState();
    };
}

function getGachaDrop() {
    gachaPity4++;
    gachaPity5++;

    // Гарант 5 звезд
    if (gachaPity5 >= 80) {
        gachaPity5 = 0;
        return get5StarDrop();
    }

    // Гарант 4 звезды
    if (gachaPity4 >= 10) {
        gachaPity4 = 0;
        return get4StarDrop();
    }

    const rand = Math.random();

    // Шанс 5 звезд
    if (rand < 0.002) { // 0.2%
        gachaPity5 = 0;
        return get5StarDrop();
    }

    // Шанс 4 звезды
    if (rand < 0.1) { // 10%
        gachaPity4 = 0;
        return get4StarDrop();
    }

    // 3 звезды
    return gacha3Star[Math.floor(Math.random() * gacha3Star.length)];
}

function get5StarDrop() {
    if (gacha5050) { // 50/50
        if (Math.random() < 0.5) {
            gacha5050 = true; // Проиграли 50/50, следующий гарант
            return gacha5StarStandard[Math.floor(Math.random() * gacha5StarStandard.length)];
        } else {
            gacha5050 = false; // Выиграли 50/50, следующий 100%
            return gacha5StarLimited[Math.floor(Math.random() * gacha5StarLimited.length)];
        }
    } else { // 100% гарант
        gacha5050 = true; // Сбрасываем на 50/50
        return gacha5StarLimited[Math.floor(Math.random() * gacha5StarLimited.length)];
    }
}

function get4StarDrop() {
    return gacha4Star[Math.floor(Math.random() * gacha4Star.length)];
}


function saveGachaState() {
    const gachaState = {
        pity5: gachaPity5,
        pity4: gachaPity4,
        gacha5050: gacha5050,
        inventory: JSON.parse(localStorage.getItem('gach-inventory')) || []
    };
    localStorage.setItem('gacha_state', JSON.stringify(gachaState));
}

function loadGachaState() {
    const gachaState = JSON.parse(localStorage.getItem('gacha_state'));
    if (gachaState) {
        gachaPity5 = gachaState.pity5 || 0;
        gachaPity4 = gachaState.pity4 || 0;
        gacha5050 = gachaState.gacha5050 !== undefined ? gachaState.gacha5050 : true;
    }
}

// Вызываем загрузку состояния при старте
document.addEventListener('DOMContentLoaded', loadGachaState);


function checkCasinoWin(bet) {
    const s1 = document.getElementById('slot-1').textContent;
    const s2 = document.getElementById('slot-2').textContent;
    const s3 = document.getElementById('slot-3').textContent;
    
    if (s1 === s2 && s2 === s3) {
        let multiplier = 5;
        if (s1 === '7️⃣') multiplier = 50;
        if (s1 === '💎') multiplier = 20;
        
        const win = bet * multiplier;
        earnMoney(win);
        alert(`ДЖЕКПОТ! Вы выиграли ${win} 💰`);
    } else if (s1 === s2 || s2 === s3 || s1 === s3) {
        const win = bet * 2;
        earnMoney(win);
        alert(`Малый выигрыш: ${win} 💰`);
    }
}
