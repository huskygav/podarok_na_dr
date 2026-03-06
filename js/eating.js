function renderInventory() {
    const list = document.getElementById('inventory-list');
    const emptyMsg = document.getElementById('empty-msg');
    if (!list) return;
    
    list.innerHTML = '';
    
    const inv = JSON.parse(localStorage.getItem('konig_inventory')) || { food: {} };
    let hasFood = false;

    // Используем глобальные данные из main.js
    for (const [id, count] of Object.entries(inv.food)) {
        if (count > 0 && foodData[id]) {
            hasFood = true;
            const item = foodData[id];
            const div = document.createElement('div');
            div.className = 'food-item text-center p-3 border rounded-3 bg-light shadow-sm';
            div.style.cursor = 'pointer';
            div.style.minWidth = '100px';
            div.style.transition = 'transform 0.2s';
            div.innerHTML = `
                <div class="display-4">${item.icon}</div>
                <div class="fw-bold">${item.name}</div>
                <div class="badge bg-primary rounded-pill mt-1">x${count}</div>
            `;
            div.onmouseover = () => div.style.transform = 'scale(1.1)';
            div.onmouseout = () => div.style.transform = 'scale(1)';
            div.onclick = () => {
                if (useFood(id, item.sat)) {
                    renderInventory();
                    alert(`Кениг съел ${item.name}!`);
                }
            };
            list.appendChild(div);
        }
    }

    if (!hasFood) {
        if (emptyMsg) emptyMsg.classList.remove('d-none');
    } else {
        if (emptyMsg) emptyMsg.classList.add('d-none');
    }
}

document.addEventListener('DOMContentLoaded', renderInventory);