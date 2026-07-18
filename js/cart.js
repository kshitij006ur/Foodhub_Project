// =========================================
// FoodHub Cart Page
// =========================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartSection = document.querySelector(".cart-section");

const subtotal = document.getElementById("subtotal");
const gst = document.getElementById("gst");
const grandTotal = document.getElementById("grandTotal");

// =========================================
// Render Cart
// =========================================

function renderCart() {

    if (cart.length === 0) {

        cartSection.style.display = "none";
        emptyCart.style.display = "block";

        return;
    }

    cartSection.style.display = "block";
    emptyCart.style.display = "none";

    cartItems.innerHTML = "";

    cart.forEach((item) => {

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <div class="cart-price">

                    ₹${item.price}

                </div>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${item.id})">

                        -

                    </button>

                    <span>

                        ${item.quantity}

                    </span>

                    <button onclick="increaseQuantity(${item.id})">

                        +

                    </button>

                </div>

            </div>

            <button

                class="remove-btn"

                onclick="removeItem(${item.id})">

                Remove

            </button>

        </div>

        `;

    });

    calculateBill();

}

// =========================================
// Increase Quantity
// =========================================

function increaseQuantity(id) {

    cart.forEach(item => {

        if (item.id === id) {

            item.quantity++;

        }

    });

    saveCart();

}

// =========================================
// Decrease Quantity
// =========================================

function decreaseQuantity(id) {

    cart.forEach(item => {

        if (item.id === id) {

            item.quantity--;

        }

    });

    cart = cart.filter(item => item.quantity > 0);

    saveCart();

}

// =========================================
// Remove Item
// =========================================

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

}
// =========================================
// Calculate Bill
// =========================================

function calculateBill() {

    let itemTotal = 0;

    cart.forEach(item => {

        itemTotal += item.price * item.quantity;

    });

    const deliveryFee = cart.length > 0 ? 40 : 0;

    const gstAmount = Math.round(itemTotal * 0.05);

    const total = itemTotal + deliveryFee + gstAmount;

    subtotal.textContent = `₹${itemTotal}`;

    gst.textContent = `₹${gstAmount}`;

    grandTotal.textContent = `₹${total}`;

}

// =========================================
// Update Cart Count
// =========================================

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    cartCount.textContent = totalItems;

}

// =========================================
// Save Cart
// =========================================

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

    updateCartCount();

}

// =========================================
// Checkout Button
// =========================================

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            showToast("Your cart is empty!");

            return;

        }

        window.location.href = "checkout.html";

    });

}

// =========================================
// Dark Mode
// =========================================

const themeBtn = document.getElementById("theme-btn");

function applyTheme() {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

        if (themeBtn) {

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        }

    }

}

applyTheme();

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        }

        else {

            localStorage.setItem("theme", "light");

            themeBtn.innerHTML =
                '<i class="fa-solid fa-moon"></i>';

        }

    });

}

// =========================================
// Initialize Page
// =========================================

window.addEventListener("DOMContentLoaded", () => {

    renderCart();

    updateCartCount();

});