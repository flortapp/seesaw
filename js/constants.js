/**
 * constants.js
 * Tüm sabit değerler burada tanımlanır
 */

const CONSTANTS = {
    // Container dimensions (CSS ile eşleşmeli!)
    CONTAINER_WIDTH: 800,    // px - Container genişliği
    CONTAINER_HEIGHT: 500,   // px - Container yüksekliği
    
    // Seesaw dimensions
    PLANK_WIDTH: 400,        // px - Seesaw tahtasının genişliği
    PLANK_HEIGHT: 20,        // px - Seesaw tahtasının yüksekliği
    
    // Physics
    MAX_ANGLE: 30,           // derece - Maksimum eğim açısı
    TORQUE_DIVISOR: 10,      // Açı hesaplamasında kullanılan bölen
    ANIMATION_SPEED: 0.1,    // Açı yumuşatma faktörü (0-1 arası)
    
    // Object properties
    MIN_WEIGHT: 1,           // kg - Minimum ağırlık
    MAX_WEIGHT: 10,          // kg - Maksimum ağırlık
    BASE_OBJECT_SIZE: 15,    // px - Temel nesne boyutu
    SIZE_PER_KG: 2,          // px/kg - Ağırlık başına ek boyut
    
    // Animation
    FALL_SPEED: 8,           // px/frame - Düşme hızı
    BOUNCE_INITIAL: -3,      // Zıplama başlangıç hızı
    BOUNCE_DECELERATION: 0.5,// Zıplama yavaşlama
    
    // Colors for objects
    COLORS: [
        '#e74c3c', // Kırmızı
        '#3498db', // Mavi
        '#2ecc71', // Yeşil
        '#f39c12', // Turuncu
        '#9b59b6', // Mor
        '#1abc9c', // Turkuaz
        '#e67e22', // Koyu turuncu
        '#34495e'  // Lacivert
    ],
    
    // LocalStorage key
    STORAGE_KEY: 'seesawState'
};
