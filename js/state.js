/**
 * state.js
 * Uygulama durumu (state) yönetimi
 */

const state = {
    // Seesaw açısı
    currentAngle: 0,
    
    // Tork değerleri
    leftTorque: 0,
    rightTorque: 0,
    
    // Toplam ağırlıklar
    leftWeight: 0,
    rightWeight: 0,
    
    // Sonraki düşürülecek ağırlık
    nextWeight: 0,
    
    // Düşürülen nesneler listesi
    objects: [],
    
    // Nesne ID sayacı
    objectIdCounter: 0
};

/**
 * State'i sıfırlar
 */
function resetState() {
    state.currentAngle = 0;
    state.leftTorque = 0;
    state.rightTorque = 0;
    state.leftWeight = 0;
    state.rightWeight = 0;
    state.objects = [];
    state.objectIdCounter = 0;
    state.nextWeight = generateRandomWeight();
}

/**
 * Rastgele ağırlık üretir (1-10 kg arası)
 */
function generateRandomWeight() {
    return Math.floor(Math.random() * CONSTANTS.MAX_WEIGHT) + CONSTANTS.MIN_WEIGHT;
}
