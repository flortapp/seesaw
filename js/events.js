/**
 * events.js
 * Event listener'lar ve kullanıcı etkileşimleri
 */

// Preview elementleri
let previewLine = null;
let previewObject = null;
let currentPreviewPosition = null;
let currentPreviewColor = null;

/**
 * Event listener'ları bağlar
 */
function setupEventListeners() {
    // Seesaw'a tıklama (container'da - preview varken de çalışsın)
    seesawContainer.addEventListener('click', handleSeesawClick);
    
    // Reset butonu
    document.getElementById('resetBtn').addEventListener('click', handleReset);
    
    // Hover preview
    seesawContainer.addEventListener('mousemove', handleSeesawHover);
    seesawContainer.addEventListener('mouseleave', handleSeesawLeave);
    
    // Sonraki rengi önceden belirle
    currentPreviewColor = CONSTANTS.COLORS[Math.floor(Math.random() * CONSTANTS.COLORS.length)];
}

/**
 * Seesaw'a tıklandığında çağrılır
 * @param {MouseEvent} event
 */
function handleSeesawClick(event) {
    let positionFromCenter;
    
    // Preview varsa onun pozisyonunu kullan
    if (currentPreviewPosition !== null) {
        positionFromCenter = currentPreviewPosition;
    } else {
        // Preview yoksa pozisyonu hesapla
        const containerRect = seesawContainer.getBoundingClientRect();
        const containerCenterX = containerRect.left + containerRect.width / 2;
        const containerCenterY = containerRect.top + containerRect.height / 2;
        
        const clickRelativeX = event.clientX - containerCenterX;
        const clickRelativeY = event.clientY - containerCenterY;
        
        const angleRad = degreesToRadians(state.currentAngle);
        const cosA = Math.cos(-angleRad);
        const sinA = Math.sin(-angleRad);
        
        positionFromCenter = clickRelativeX * cosA - clickRelativeY * sinA;
        
        // Seesaw sınırları kontrolü
        const halfPlankWidth = CONSTANTS.PLANK_WIDTH / 2;
        if (Math.abs(positionFromCenter) > halfPlankWidth || Math.abs(positionFromCenter) < 10) {
            return;
        }
    }
    
    // Sol/sağ tarafı ve mesafeyi belirle
    const side = positionFromCenter < 0 ? 'left' : 'right';
    const distance = Math.abs(positionFromCenter);
    
    // Yeni nesne oluştur
    const weight = state.nextWeight;
    const size = CONSTANTS.BASE_OBJECT_SIZE + (weight * CONSTANTS.SIZE_PER_KG);
    
    // Preview rengi varsa onu kullan, yoksa rastgele
    const color = currentPreviewColor || CONSTANTS.COLORS[Math.floor(Math.random() * CONSTANTS.COLORS.length)];
    
    const objectData = {
        id: state.objectIdCounter++,
        position: positionFromCenter,
        distance: distance,
        side: side,
        weight: weight,
        size: size,
        color: color,
        element: null,
        falling: true,
        y: -size,                      // Preview'ın olduğu yerden başla
        bounceVelocity: 0,
        torqueApplied: false           // Tork henüz uygulanmadı - inince uygulanacak
    };
    
    // DOM elementi oluştur
    objectData.element = createObjectElement(objectData);
    
    // State'e ekle
    state.objects.push(objectData);
    
    // NOT: Tork HEMEN uygulanmıyor - nesne seesaw'a değdiğinde uygulanacak
    // Bu renderer.js'deki updateObjectPosition içinde yapılıyor
    
    // Sonraki ağırlığı ve rengi belirle
    state.nextWeight = generateRandomWeight();
    currentPreviewColor = CONSTANTS.COLORS[Math.floor(Math.random() * CONSTANTS.COLORS.length)];
    
    // UI güncelle
    updateStats();
    addLogEntry(`📦 ${weight}kg dropping on ${side} side...`);
    
    // Preview'ı kaldır
    removePreview();
}

/**
 * Reset butonuna tıklandığında çağrılır
 */
function handleReset() {
    // 1. Tüm nesneleri DOM'dan kaldır
    clearAllObjects();
    
    // 2. State'i sıfırla
    resetState();
    
    // 3. LocalStorage'ı temizle
    clearStorage();
    
    // 4. Log'u temizle
    clearLog();
    
    // 5. UI'ı güncelle
    updateStats();
    updatePlankRotation();
    
    // Log mesajı ekle
    addLogEntry('🔄 Seesaw has been reset');
}

/**
 * Mouse seesaw üzerinde hareket ettiğinde (preview için)
 * @param {MouseEvent} event
 */
function handleSeesawHover(event) {
    // Container'ın merkez noktasını bul
    const containerRect = seesawContainer.getBoundingClientRect();
    const containerCenterX = containerRect.left + containerRect.width / 2;
    const containerCenterY = containerRect.top + containerRect.height / 2;
    
    // Tıklama pozisyonunu container merkezine göre hesapla
    const clickRelativeX = event.clientX - containerCenterX;
    const clickRelativeY = event.clientY - containerCenterY;
    
    // Dönen seesaw'ı hesaba katmak için TERS rotasyon uygula
    const angleRad = degreesToRadians(state.currentAngle);
    const cosA = Math.cos(-angleRad);
    const sinA = Math.sin(-angleRad);
    const unrotatedX = clickRelativeX * cosA - clickRelativeY * sinA;
    
    // Seesaw sınırları içinde mi kontrol et
    const halfPlankWidth = CONSTANTS.PLANK_WIDTH / 2;
    if (Math.abs(unrotatedX) > halfPlankWidth || Math.abs(unrotatedX) < 10) {
        removePreview();
        return;
    }
    
    // Preview pozisyonunu kaydet
    currentPreviewPosition = unrotatedX;
    
    // Preview elementlerini oluştur veya güncelle
    showPreview(unrotatedX);
}

/**
 * Preview elementlerini gösterir/günceller
 * @param {number} positionX - Merkeze göre X pozisyonu
 */
function showPreview(positionX) {
    const centerX = CONSTANTS.CONTAINER_WIDTH / 2;
    const centerY = CONSTANTS.CONTAINER_HEIGHT / 2;
    const weight = state.nextWeight;
    const size = CONSTANTS.BASE_OBJECT_SIZE + (weight * CONSTANTS.SIZE_PER_KG);
    
    // Açıya göre seesaw üzerindeki hedef noktayı hesapla
    const angleRad = degreesToRadians(state.currentAngle);
    const targetX = centerX + positionX * Math.cos(angleRad);
    const targetY = centerY + positionX * Math.sin(angleRad);
    
    // Preview line oluştur
    if (!previewLine) {
        previewLine = document.createElement('div');
        previewLine.className = 'preview-line';
        seesawContainer.appendChild(previewLine);
    }
    
    // Preview object oluştur
    if (!previewObject) {
        previewObject = document.createElement('div');
        previewObject.className = 'preview-object';
        seesawContainer.appendChild(previewObject);
    }
    
    // Preview line pozisyonu (yukarıdan seesaw'a kadar)
    const lineX = centerX + positionX - 1;
    const lineTop = 20;
    const lineHeight = targetY - lineTop - size;
    
    previewLine.style.left = lineX + 'px';
    previewLine.style.top = lineTop + 'px';
    previewLine.style.height = Math.max(0, lineHeight) + 'px';
    
    // Preview object pozisyonu (çizginin tepesinde)
    previewObject.style.width = size * 2 + 'px';
    previewObject.style.height = size * 2 + 'px';
    previewObject.style.left = (centerX + positionX - size) + 'px';
    previewObject.style.top = (lineTop - size) + 'px';
    previewObject.style.background = currentPreviewColor;
    previewObject.textContent = weight + 'kg';
}

/**
 * Preview elementlerini kaldırır
 */
function removePreview() {
    if (previewLine && previewLine.parentNode) {
        previewLine.parentNode.removeChild(previewLine);
        previewLine = null;
    }
    if (previewObject && previewObject.parentNode) {
        previewObject.parentNode.removeChild(previewObject);
        previewObject = null;
    }
    currentPreviewPosition = null;
}

/**
 * Mouse seesaw'dan ayrıldığında
 */
function handleSeesawLeave() {
    removePreview();
}
