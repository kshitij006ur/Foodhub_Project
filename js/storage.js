// =========================================
// FoodHub Storage Utility
// =========================================

// ---------- CART ----------

function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}

function saveCart(cart) {

    localStorage.setItem("cart", JSON.stringify(cart));

}

function clearCart() {

    localStorage.removeItem("cart");

}

// ---------- ORDERS ----------

function getOrders() {

    return JSON.parse(localStorage.getItem("orders")) || [];

}

function saveOrders(orders) {

    localStorage.setItem("orders", JSON.stringify(orders));

}

function clearOrders() {

    localStorage.removeItem("orders");

}

// ---------- THEME ----------

function getTheme() {

    return localStorage.getItem("theme") || "light";

}

function saveTheme(theme) {

    localStorage.setItem("theme", theme);

}

// ---------- CART COUNT ----------

function getCartItemCount() {

    const cart = getCart();

    let total = 0;

    cart.forEach(item => {

        total += item.quantity;

    });

    return total;

}

// ---------- TOTAL PRICE ----------

function getCartTotal() {

    const cart = getCart();

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

    });

    return total;

}

// ---------- GST ----------

function calculateGST(amount) {

    return Math.round(amount * 0.05);

}

// ---------- DELIVERY ----------

function getDeliveryFee() {

    return getCart().length > 0 ? 40 : 0;

}

// ---------- GRAND TOTAL ----------

function getGrandTotal() {

    const subtotal = getCartTotal();

    const gst = calculateGST(subtotal);

    const delivery = getDeliveryFee();

    return subtotal + gst + delivery;

}

// ---------- ORDER ID ----------

function generateOrderId() {

    return Date.now();

}

// ---------- DATE ----------

function getCurrentDateTime() {

    return new Date().toLocaleString();

}

// ---------- CLEAR EVERYTHING ----------

function clearAllStorage() {

    localStorage.clear();

}

console.log("Storage Utility Loaded");
// =========================================
// Toast Notification
// =========================================
function showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
window.showToast = showToast;
