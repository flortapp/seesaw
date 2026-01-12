/**
 * renderer.js
 * DOM manipülasyonu ve görselleştirme
 */

// DOM Elementleri (main.js'de initialize edilecek)
let seesawContainer;
let seesawPlank;
let seesawClickable;
let logContainer;

/**
 * DOM elementlerini cache'ler
 */
function initializeDOM() {
    seesawContainer = document.getElementById('seesawContainer');
    seesawPlank = document.getElementById('seesawPlank');
    seesawClickable = document.getElementById('seesawClickable');
    logContainer = document.getElementById('log');
}

/**
 * İstatistikleri günceller
 */
function updateStats() {
    document.getElementById('leftWeight').textContent = state.leftWeight.toFixed(1) + ' kg';
    document.getElementById('rightWeight').textContent = state.rightWeight.toFixed(1) + ' kg';
    document.getElementById('nextWeight').textContent = state.nextWeight + ' kg';
    document.getElementById('angle').textContent = state.currentAngle.toFixed(1) + '°';
}

/**
 * Seesaw tahtasının rotasyonunu günceller
 */
function updatePlankRotation() {
    const transform = `translateX(-50%) translateY(-50%) rotate(${state.currentAngle}deg)`;
    seesawPlank.style.transform = transform;
    
    // Tıklanabilir alanı da aynı şekilde döndür (ama translateY yok çünkü height: 100%)
    seesawClickable.style.transform = `translateX(-50%) rotate(${state.currentAngle}deg)`;
}

/**
 * Bir nesnenin pozisyonunu seesaw üzerinde günceller
 * @param {Object} obj - Nesne verisi
 */
function updateObjectPosition(obj) {
    if (!obj.element) return;
    
    // Seesaw merkez noktası (pivot noktası - container ortası)
    const centerX = CONSTANTS.CONTAINER_WIDTH / 2;
    const centerY = CONSTANTS.CONTAINER_HEIGHT / 2;
    
    const angleRad = degreesToRadians(state.currentAngle);
    
    // Düşme animasyonu
    if (obj.falling) {
        obj.y += CONSTANTS.FALL_SPEED;
        
        // Hedef Y pozisyonunu hesapla (seesaw üzerindeki pozisyon)
        const rotatedY = obj.position * Math.sin(angleRad);
        const targetY = centerY + rotatedY - obj.size;
        
        if (obj.y >= targetY) {
            obj.y = targetY;
            obj.falling = false;
            obj.bounceVelocity = CONSTANTS.BOUNCE_INITIAL;
            
            // NESNE SEESİW'A DEĞDİ - ŞİMDİ TORK UYGULA
            if (!obj.torqueApplied) {
                obj.torqueApplied = true;
                addTorque(obj.side, obj.weight, obj.distance);
                updateStats();
                
                // Log mesajını güncelle
                addLogEntry(`✓ ${obj.weight}kg landed on ${obj.side} side at ${obj.distance.toFixed(0)}px`);
                
                // LocalStorage'a kaydet
                saveState();
            }
            
            // Hemen doğru pozisyona yerleştir
            updateObjectPosition(obj);
            return;
        }
        
        // Düşerken SABIT X pozisyonunda düz aşağı düşer
        obj.element.style.left = (centerX + obj.position - obj.size) + 'px';
        obj.element.style.top = obj.y + 'px';
    } else {
        // Seesaw üzerinde - rotasyona göre pozisyon hesapla
        // Rotasyon matrisi: noktayı merkez etrafında döndür
        const rotatedX = obj.position * Math.cos(angleRad);
        const rotatedY = obj.position * Math.sin(angleRad);
        
        // Bounce efekti (nesne indiğinde hafif zıplama)
        let bounceOffset = 0;
        if (Math.abs(obj.bounceVelocity) > 0.1) {
            bounceOffset = obj.bounceVelocity;
            obj.bounceVelocity += CONSTANTS.BOUNCE_DECELERATION;
            if (obj.bounceVelocity > 0) {
                obj.bounceVelocity = 0;
            }
        }
        
        // Bounce offset - seesaw yüzeyine DİK yönde (yukarı doğru)
        // Normal vektör: (-sin(angle), -cos(angle)) yani yüzeyden uzaklaşma yönü
        const bounceX = bounceOffset * Math.sin(angleRad);
        const bounceY = bounceOffset * Math.cos(angleRad);
        
        // Final pozisyon - nesne seesaw üzerinde kalır
        const finalX = centerX + rotatedX - obj.size + bounceX;
        const finalY = centerY + rotatedY - obj.size + bounceY;
        
        obj.element.style.left = finalX + 'px';
        obj.element.style.top = finalY + 'px';
    }
}

/**
 * Yeni bir nesne elementi oluşturur
 * @param {Object} objectData - Nesne verisi
 * @returns {HTMLElement} Oluşturulan element
 */
function createObjectElement(objectData) {
    const obj = document.createElement('div');
    obj.className = 'object';
    obj.id = 'object-' + objectData.id;
    obj.style.width = objectData.size * 2 + 'px';
    obj.style.height = objectData.size * 2 + 'px';
    obj.style.background = objectData.color;
    obj.textContent = objectData.weight + 'kg';
    
    seesawContainer.appendChild(obj);
    return obj;
}

/**
 * Tüm nesneleri DOM'dan kaldırır
 */
function clearAllObjects() {
    state.objects.forEach(obj => {
        if (obj.element && obj.element.parentNode) {
            obj.element.parentNode.removeChild(obj.element);
        }
    });
}

/**
 * Log'a yeni giriş ekler
 * @param {string} message - Log mesajı
 */
function addLogEntry(message) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = message;
    
    // En üste ekle
    logContainer.insertBefore(entry, logContainer.firstChild);
    
    // Maksimum 10 log tut
    while (logContainer.children.length > 10) {
        logContainer.removeChild(logContainer.lastChild);
    }
}

/**
 * Log'u temizler
 */
function clearLog() {
    logContainer.innerHTML = '';
}
