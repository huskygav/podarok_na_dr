// Данные об аксессуарах (Унифицированные слоты)
const accessoryData = {
    'hat': { name: 'Шляпа', img: 'src/hat.png', slot: 'hat' },
    'glasses': { name: 'Очки', img: 'src/glasses.png', slot: 'glasses' },
    'beach_hat': { name: 'Пляжная шляпа', img: 'src/beach_hat.png', slot: 'hat' },
    'ledenec': { name: 'Леденец', img: 'src/lol.png', slot: 'clothes' },
    'pechat': { name: 'Печать чистоты', img: 'src/pechat.png', slot: 'emblem' },
    'courier': { name: 'НКР бошка', img: 'src/courier.png', slot: 'hat' },
    'flowers': { name: 'Венок', img: 'src/flowers.png', slot: 'hat' }
};

// Данные о еде
const foodData = {
    'apple': { name: 'Красное яблочко', icon: '🍎', sat: 10, price: 5 },
    'burger': { name: 'Бургер', icon: '🍔', sat: 50, price: 20 },
    'pepsi': { name: 'Пепси', icon: '🥤', sat: 15, price: 10 },
    'terminid': { name: 'Терминид', icon: '🦟', sat: 40, price: 35 },
    'cake': { name: 'Торт', icon: '🎂', sat: 60, price: 45 },
    'tea': { name: 'Чай', icon: '🍵', sat: 10, price: 8 }
};

// Визуализация надетых аксессуаров
function updateEquippedVisuals() {
    const equipped = JSON.parse(localStorage.getItem('konig_equipped')) || {};
    
    // Ищем все контейнеры аксессуаров (на главной, в еде и т.д.)
    const containers = document.querySelectorAll('.accessories-container');
    
    containers.forEach(container => {
        // Пропускаем гонки, там отрисовка в канвасе
        if (container.id === 'equipped-racing-container') return;
        
        container.innerHTML = '';
        
        // Порядок слоев: тело -> одежда -> шляпа -> очки -> лицо -> эмблема
        const slotPriority = ['body', 'clothes', 'hat', 'glasses', 'face', 'emblem'];
        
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
    });
}

// Инициализация потребностей из localStorage или значения по умолчанию
let needs = JSON.parse(localStorage.getItem('konig_needs')) || {
    play: 100,
    eat: 100,
    wc: 100,
    sleep: 100
};

// Инициализация денег и инвентаря
let money = localStorage.getItem('konig_money') !== null ? parseInt(localStorage.getItem('konig_money')) : 100;
let isBoughtByKonig2 = localStorage.getItem('konig_bought') === 'true';
let inventory = JSON.parse(localStorage.getItem('konig_inventory')) || {
    food: {},
    accessories: []
};

// Обновление фона кнопок в зависимости от потребностей
function updateNeedButtons() {
    const buttons = {
        'play-btn': 'play',
        'eat-btn': 'eat',
        'wc-btn': 'wc',
        'sleep-btn': 'sleep'
    };

    for (const [id, need] of Object.entries(buttons)) {
        const btn = document.getElementById(id);
        if (btn) {
            const value = needs[need];
            btn.style.background = `linear-gradient(to right, #198754 ${value}%, #dc3545 ${value}%)`;
            btn.style.borderColor = value < 20 ? '#dc3545' : '#198754';
        }
    }
    
    localStorage.setItem('konig_needs', JSON.stringify(needs));
}

// Обновление отображения денег на всех страницах
function updateMoneyDisplay() {
    const moneyDisplays = document.querySelectorAll('.money-count');
    moneyDisplays.forEach(el => {
        el.textContent = money;
        // Если баланс отрицательный, красим в красный
        if (money < 0) {
            el.style.color = '#dc3545';
        } else {
            el.style.color = '';
        }
    });
    localStorage.setItem('konig_money', money);
    
    // Пасхалка
    if (money <= -67 && !isBoughtByKonig2) {
        triggerKonig2EasterEgg();
    }
}

function triggerKonig2EasterEgg() {
    isBoughtByKonig2 = true;
    localStorage.setItem('konig_bought', 'true');
    
    // Создаем окно диалога
    const dialog = document.createElement('div');
    dialog.style.cssText = `
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
        background: white; padding: 30px; border-radius: 20px; box-shadow: 0 0 100px rgba(0,0,0,0.5);
        z-index: 10000; text-align: center; max-width: 400px; width: 90%;
    `;
    
    dialog.innerHTML = `
        <img src="src/konig2.png" style="width: 150px; margin-bottom: 20px;">
        <h3>Ой..........</h3>
        <p>Похоже, ты совсем заигралась в казино и проиграла всё......</p>
        <p>Ради тебя, <b>Кениг</b> выкупает твои долги, но теперь ты его жена!</p>
        <button class="btn btn-danger w-100 mt-3" id="konig2-accept">Что?! Ну ладно...</button>
    `;
    
    document.body.appendChild(dialog);
    
    document.getElementById('konig2-accept').onclick = () => {
        money = 100; // Прощаем долги
        updateMoneyDisplay();
        dialog.remove();
        alert("Кениг теперь приглядывает за тобой на главной!");
        window.location.href = 'main.html';
    };
}

// Покупка товара
function buyItem(name, price, type, id) {
    if (money >= price) {
        money -= price;
        
        if (type === 'food') {
            inventory.food[id] = (inventory.food[id] || 0) + 1;
        } else if (type === 'accessory') {
            if (!inventory.accessories.includes(id)) {
                inventory.accessories.push(id);
            } else {
                alert('У вас уже есть этот аксессуар!');
                money += price; // Возвращаем деньги
                return false;
            }
        }
        
        localStorage.setItem('konig_inventory', JSON.stringify(inventory));
        updateMoneyDisplay();
        alert(`Вы купили ${name}!`);
        return true;
    } else {
        alert('Недостаточно монет!');
        return false;
    }
}

// Заработок денег
function earnMoney(amount) {
    money += amount;
    updateMoneyDisplay();
}

// Использование предмета
function useFood(id, saturation) {
    if (inventory.food[id] > 0) {
        inventory.food[id]--;
        replenishNeed('eat', saturation);
        // При еде падает туалет
        needs.wc -= 5;
        if (needs.wc < 0) needs.wc = 0;
        
        localStorage.setItem('konig_inventory', JSON.stringify(inventory));
        updateNeedButtons();
        return true;
    }
    return false;
}

// Уменьшение потребностей
function startNeedsDegradation() {
    setInterval(() => {
        let changed = false;
        
        // Игра падает по времени
        if (needs.play > 0) {
            needs.play -= 0.1;
            if (needs.play < 0) needs.play = 0;
            changed = true;
        }

        // Сон падает по времени 
        if (needs.sleep > 0) {
            needs.sleep -= 0.05;
            if (needs.sleep < 0) needs.sleep = 0;
            changed = true;
        }

        if (changed) updateNeedButtons();
    }, 10000); // Каждые 10 секунд
}

// Восполнение потребности
function replenishNeed(need, amount) {
    if (needs[need] !== undefined) {
        needs[need] += amount;
        if (needs[need] > 100) needs[need] = 100;
        
        if (need === 'play') {
            // От игр падает голод и немного сон
            needs.eat -= (amount / 2);
            needs.sleep -= (amount / 4);
        }
        
        if (needs.eat < 0) needs.eat = 0;
        if (needs.sleep < 0) needs.sleep = 0;
        
        updateNeedButtons();
    }
}



// Функции для гардероба
function openWardrobe() {
    const modal = document.getElementById('wardrobe-modal');
    if (modal) {
        modal.classList.remove('d-none');
        renderWardrobe();
    }
}

function closeWardrobe() {
    const modal = document.getElementById('wardrobe-modal');
    if (modal) {
        modal.classList.add('d-none');
    }
}

// Функции для настроек
function openSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.remove('d-none');
    }
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.add('d-none');
    }
}

function resetGame() {
    if (confirm("Вы уверены, что хотите начать всё сначала? Весь прогресс будет удален навсегда!")) {
        localStorage.clear();
        location.reload();
    }
}

function renderWardrobe() {
    const list = document.getElementById('accessory-list');
    const empty = document.getElementById('no-accessories');
    if (!list) return;
    
    list.innerHTML = '';
    
    const inv = JSON.parse(localStorage.getItem('konig_inventory')) || { accessories: [] };
    const equipped = JSON.parse(localStorage.getItem('konig_equipped')) || {};

    if (inv.accessories.length === 0) {
        if (empty) empty.classList.remove('d-none');
        return;
    }
    if (empty) empty.classList.add('d-none');

    inv.accessories.forEach(id => {
        const data = accessoryData[id];
        const div = document.createElement('div');
        const isEquipped = equipped[data.slot] === id;
        
        div.className = `accessory-item p-3 border rounded-3 text-center ${isEquipped ? 'border-primary bg-light' : ''}`;
        div.style.cursor = 'pointer';
        div.style.minWidth = '100px';
        div.innerHTML = `
            <img src="${data.img}" style="width: 50px; height: 50px; object-fit: contain;" class="mb-2">
            <div class="small fw-bold">${data.name}</div>
            <button class="btn btn-sm mt-2 ${isEquipped ? 'btn-danger' : 'btn-success'}">
                ${isEquipped ? 'Снять' : 'Надеть'}
            </button>
        `;
        div.onclick = () => toggleAccessory(id);
        list.appendChild(div);
    });
}

function toggleAccessory(id) {
    const data = accessoryData[id];
    let equipped = JSON.parse(localStorage.getItem('konig_equipped')) || {};
    
    if (equipped[data.slot] === id) {
        delete equipped[data.slot];
    } else {
        equipped[data.slot] = id;
    }
    
    localStorage.setItem('konig_equipped', JSON.stringify(equipped));
    renderWardrobe();
    updateEquippedVisuals();
}

// Функция для обновления всех динамических элементов на странице
function refreshUI() {
    // Перечитываем деньги из хранилища, так как они могли измениться на другой странице
    money = localStorage.getItem('konig_money') !== null ? parseInt(localStorage.getItem('konig_money')) : 100;
    updateNeedButtons();
    updateMoneyDisplay();
    updateEquippedVisuals();
    updateCharacterShelf(); // Обновляем стеллаж с персонажами
}

function updateCharacterShelf() {
    const shelfGrid = document.querySelector('#character-shelf-container .shelf-grid');
    if (!shelfGrid) return;

    const displayedCharacters = JSON.parse(localStorage.getItem('displayed_characters')) || [];
    shelfGrid.innerHTML = '';

    for (let i = 0; i < 9; i++) {
        const slot = document.createElement('div');
        slot.className = 'shelf-slot';
        const char = displayedCharacters[i];
        if (char) {
            const img = document.createElement('img');
            img.src = char.image;
            img.className = 'img-fluid';
            img.alt = char.name;
            slot.appendChild(img);
        }
        shelfGrid.appendChild(slot);
    }
}

function openCharacterShelfModal() {
    const modal = document.getElementById('character-shelf-modal');
    if (modal) {
        modal.classList.remove('d-none');
        renderCharacterShelfList();
    }
}

function closeCharacterShelfModal() {
    const modal = document.getElementById('character-shelf-modal');
    if (modal) {
        modal.classList.add('d-none');
    }
}

function renderCharacterShelfList() {
    const list = document.getElementById('character-shelf-list');
    const inventory = JSON.parse(localStorage.getItem('gach-inventory')) || [];
    const displayedCharacters = JSON.parse(localStorage.getItem('displayed_characters')) || [];
    list.innerHTML = '';

    inventory.forEach(char => {
        const isDisplayed = displayedCharacters.find(d => d.name === char.name);
        const div = document.createElement('div');
        div.className = `accessory-item p-3 border rounded-3 text-center ${isDisplayed ? 'border-primary bg-light' : ''}`;
        div.style.cursor = 'pointer';
        div.innerHTML = `
            <img src="${char.image}" style="width: 50px; height: 50px; object-fit: contain;" class="mb-2">
            <div class="small fw-bold">${char.name}</div>
            <button class="btn btn-sm mt-2 ${isDisplayed ? 'btn-danger' : 'btn-success'}">
                ${isDisplayed ? 'Убрать' : 'Поставить'}
            </button>
        `;
        div.onclick = () => toggleCharacterOnShelf(char);
        list.appendChild(div);
    });
}

function toggleCharacterOnShelf(char) {
    let displayedCharacters = JSON.parse(localStorage.getItem('displayed_characters')) || [];
    const charIndex = displayedCharacters.findIndex(d => d.name === char.name);

    if (charIndex > -1) {
        displayedCharacters.splice(charIndex, 1);
    } else {
        if (displayedCharacters.length < 9) {
            displayedCharacters.push(char);
        }
    }

    localStorage.setItem('displayed_characters', JSON.stringify(displayedCharacters));
    renderCharacterShelfList();
    updateCharacterShelf();
}



// Инициализация при первой загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    refreshUI();
    startNeedsDegradation(); // Запускаем деградацию только один раз
    
    // Инициализация Кенига2 на главной
    if (window.location.pathname.includes('main.html') && isBoughtByKonig2) {
        initKonig2();
    }
});

// Обновление UI при возвращении на страницу
window.addEventListener('pageshow', (event) => {
    // Если страница была восстановлена из кэша (bfcache), ее состояние могло устареть
    if (event.persisted) {
        refreshUI();
    }
});

function initKonig2() {
    const container = document.getElementById('konig2-container');
    const speech = document.getElementById('konig2-speech');
    const text = document.getElementById('konig2-text');
    
    if (!container) return;
    
    container.classList.remove('d-none');
    
    // Фразы Кенига
    const phrases = [
        "Ну как ты, моя дорогая жена?",
        "<3 <3!! <3 <3 <3",
        "<3 <3!!",
        "Я слышал что ты говорила про меня в дискорде да я дам тебе потрогать мои ляжки",
        "Не надо делать мне больно я котенок ласковый как котенок"
    ];
    
    // Выдача денег 
    setInterval(() => {
        earnMoney(50);
        showKonig2Speech("Вот, держи 50 монет. Трать с умом.");
    }, 90000);

    setInterval(() => {
        earnMoney(50);
        showKonig2Speech("Империум. Долгие тысячелетия прошли с тех пор как человечество сделало свои первые робкие шаги в темную пустоту космоса. Звездные империи восходили к славе и разрушались, но человечество всегда преодолевало трудности. Но сейчас, оно сталкивается с самой отчаянной войной за всё свое существование.");
    }, 80000);
    
    // Клик по Кенигу
    container.onclick = () => {
        const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
        showKonig2Speech(randomPhrase);
    };
}

function showKonig2Speech(msg) {
    const speech = document.getElementById('konig2-speech');
    const text = document.getElementById('konig2-text');
    if (!speech || !text) return;
    
    text.textContent = msg;
    speech.classList.remove('d-none');
    
    setTimeout(() => {
        speech.classList.add('d-none');
    }, 10000);
}