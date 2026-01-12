/**
 * main.js
 * Ana uygulama dosyası - Başlatma ve ana döngü
 */

/**
 * Uygulamayı başlatır
 */
function init() {
    console.log('🎢 Seesaw Simulation Starting...');
    
    // 1. DOM elementlerini cache'le
    initializeDOM();
    
    // 2. LocalStorage'dan state'i yükle
    const hasStoredState = loadState();
    
    if (hasStoredState) {
        console.log('📦 Saved state loaded from localStorage');
        // Kayıtlı nesneleri yeniden oluştur
        restoreObjects();
    } else {
        // Yeni oyun başlat
        resetState();
    }
    
    // 3. Event listener'ları bağla
    setupEventListeners();
    
    // 4. UI'ı güncelle
    updateStats();
    updatePlankRotation();
    
    // 5. Ana animasyon döngüsünü başlat
    startAnimationLoop();
    
    console.log('✅ Seesaw Simulation Ready!');
}

/**
 * LocalStorage'dan yüklenen nesneleri DOM'a ekler
 */
function restoreObjects() {
    // state.objects zaten loadState() ile yüklenmiş durumda
    // Sadece DOM elementlerini oluşturmamız ve eksik özellikleri eklememiz gerekiyor
    
    state.objects.forEach(objData => {
        // Eksik özellikleri ekle (localStorage'dan gelmeyenler)
        objData.falling = false;        // Zaten yerleşmiş durumda
        objData.y = 0;
        objData.bounceVelocity = 0;
        objData.torqueApplied = true;   // Tork zaten uygulanmış
        
        // DOM elementi oluştur
        objData.element = createObjectElement(objData);
    });
    
    // Log mesajı
    if (state.objects.length > 0) {
        addLogEntry(`📂 Restored ${state.objects.length} object(s) from saved state`);
    }
}

// Son güncellenen açı değeri (gereksiz DOM güncellemelerini önlemek için)
let lastDisplayedAngle = null;

/**
 * Ana animasyon döngüsü
 */
function animationLoop() {
    // 1. Hedef açıyı hesapla
    const targetAngle = calculateTargetAngle();
    
    // 2. Açıyı yumuşak şekilde güncelle
    updateAngle(targetAngle);
    
    // 3. Seesaw rotasyonunu güncelle
    updatePlankRotation();
    
    // 4. Açı değişmişse stats'ı güncelle (performans optimizasyonu)
    const currentAngleRounded = Math.round(state.currentAngle * 10) / 10;
    if (lastDisplayedAngle !== currentAngleRounded) {
        lastDisplayedAngle = currentAngleRounded;
        document.getElementById('angle').textContent = currentAngleRounded.toFixed(1) + '°';
    }
    
    // 5. Nesnelerin pozisyonlarını güncelle
    state.objects.forEach(obj => {
        if (obj.element) {
            updateObjectPosition(obj);
        }
    });
    
    // 6. Döngüyü devam ettir
    requestAnimationFrame(animationLoop);
}

/**
 * Animasyon döngüsünü başlatır
 */
function startAnimationLoop() {
    requestAnimationFrame(animationLoop);
}

// Sayfa yüklendiğinde uygulamayı başlat
document.addEventListener('DOMContentLoaded', init);
