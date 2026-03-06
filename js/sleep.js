let sleepZInterval;

function spawnZ() {
    const konig = document.getElementById('konig-sleep');
    if (!konig) return;
    
    const z = document.createElement('div');
    z.className = 'z-effect';
    z.textContent = 'Z';
    
    // Получаем позицию кенига
    const rect = konig.getBoundingClientRect();
    
    // Позиционируем Z рядом с головой кенига 
    const x = rect.left + rect.width / 2 + (Math.random() * 40 - 20);
    const y = rect.top + (Math.random() * 40 - 20);
    
    z.style.left = x + 'px';
    z.style.top = y + 'px';
    
    // Рандомный размер
    z.style.fontSize = (1 + Math.random() * 2) + 'rem';
    
    document.body.appendChild(z);
    
    // Удаляем после анимации (3 сек в CSS)
    setTimeout(() => z.remove(), 3000);
}

function toggleSleep() {
    document.body.classList.toggle('dark-mode');
    const btn = event.target;
    
    if (document.body.classList.contains('dark-mode')) {
        btn.textContent = 'Включить свет';
        document.getElementById('konig-sleep').style.opacity = '0.5';
        
        // Пока свет выключен, энергия восстанавливается
        window.sleepInterval = setInterval(() => replenishNeed('sleep', 5), 2000);
        
        // Добавляем эффект Z
        sleepZInterval = setInterval(spawnZ, 1000);
    } else {
        btn.textContent = '💤 Выключить свет';
        document.getElementById('konig-sleep').style.opacity = '1';
        
        clearInterval(window.sleepInterval);
        clearInterval(sleepZInterval);
        
        // Удаляем все Z на экране
        document.querySelectorAll('.z-effect').forEach(el => el.remove());
    }
}
