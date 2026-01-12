/**
 * physics.js
 * Fizik hesaplamaları - Tork ve açı
 */

/**
 * Hedef açıyı hesaplar
 * Formül: angle = clamp((rightTorque - leftTorque) / 10, -30, 30)
 * @returns {number} Hedef açı (derece)
 */
function calculateTargetAngle() {
    const torqueDiff = state.rightTorque - state.leftTorque;
    return Math.max(
        -CONSTANTS.MAX_ANGLE,
        Math.min(CONSTANTS.MAX_ANGLE, torqueDiff / CONSTANTS.TORQUE_DIVISOR)
    );
}

/**
 * Bir nesnenin torkunu hesaplar
 * Formül: torque = weight × distance
 * @param {number} weight - Ağırlık (kg)
 * @param {number} distance - Merkeze uzaklık (px)
 * @returns {number} Tork değeri
 */
function calculateTorque(weight, distance) {
    return weight * distance;
}

/**
 * Bir nesne eklendiğinde tork değerlerini günceller
 * @param {string} side - 'left' veya 'right'
 * @param {number} weight - Ağırlık (kg)
 * @param {number} distance - Merkeze uzaklık (px)
 */
function addTorque(side, weight, distance) {
    const torque = calculateTorque(weight, distance);
    
    if (side === 'left') {
        state.leftTorque += torque;
        state.leftWeight += weight;
    } else {
        state.rightTorque += torque;
        state.rightWeight += weight;
    }
}

/**
 * Açıyı yumuşak bir şekilde günceller (lerp - linear interpolation)
 * @param {number} targetAngle - Hedef açı
 */
function updateAngle(targetAngle) {
    // Yumuşak geçiş: mevcut açı, hedef açıya doğru yüzde olarak yaklaşır
    state.currentAngle += (targetAngle - state.currentAngle) * CONSTANTS.ANIMATION_SPEED;
}

/**
 * Derece cinsinden açıyı radyana çevirir
 * @param {number} degrees - Derece
 * @returns {number} Radyan
 */
function degreesToRadians(degrees) {
    return degrees * Math.PI / 180;
}
