/**
 * storage.js
 * LocalStorage işlemleri - Sayfa yenilendiğinde durum korunur
 */

/**
 * State'i localStorage'a kaydeder
 */
function saveState() {
    try {
        const dataToSave = {
            currentAngle: state.currentAngle,
            leftTorque: state.leftTorque,
            rightTorque: state.rightTorque,
            leftWeight: state.leftWeight,
            rightWeight: state.rightWeight,
            nextWeight: state.nextWeight,
            objectIdCounter: state.objectIdCounter,
            // Objects için sadece gerekli verileri kaydet (DOM referansları hariç)
            objects: state.objects.map(obj => ({
                id: obj.id,
                position: obj.position,
                distance: obj.distance,
                side: obj.side,
                weight: obj.weight,
                size: obj.size,
                color: obj.color,
                torqueApplied: obj.torqueApplied
            }))
        };
        
        localStorage.setItem(CONSTANTS.STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (error) {
        console.warn('LocalStorage kaydetme hatası:', error);
    }
}

/**
 * State'i localStorage'dan yükler
 * @returns {boolean} Yükleme başarılı mı?
 */
function loadState() {
    try {
        const savedData = localStorage.getItem(CONSTANTS.STORAGE_KEY);
        
        if (!savedData) {
            return false;
        }
        
        const parsedData = JSON.parse(savedData);
        
        // State'i geri yükle
        state.currentAngle = parsedData.currentAngle || 0;
        state.leftTorque = parsedData.leftTorque || 0;
        state.rightTorque = parsedData.rightTorque || 0;
        state.leftWeight = parsedData.leftWeight || 0;
        state.rightWeight = parsedData.rightWeight || 0;
        state.nextWeight = parsedData.nextWeight || generateRandomWeight();
        state.objectIdCounter = parsedData.objectIdCounter || 0;
        
        // Objects'i geri yükle (DOM elementleri sonra oluşturulacak)
        state.objects = parsedData.objects || [];
        
        return true;
    } catch (error) {
        console.warn('LocalStorage yükleme hatası:', error);
        return false;
    }
}

/**
 * localStorage'ı temizler
 */
function clearStorage() {
    try {
        localStorage.removeItem(CONSTANTS.STORAGE_KEY);
    } catch (error) {
        console.warn('LocalStorage temizleme hatası:', error);
    }
}
