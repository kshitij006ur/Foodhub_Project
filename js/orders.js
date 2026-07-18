// =========================================
// FoodHub Orders Page
// =========================================

const orders = JSON.parse(localStorage.getItem("orders")) || [];

const ordersContainer = document.getElementById("ordersContainer");
const emptyOrders = document.getElementById("emptyOrders");
const cartCount = document.getElementById("cart-count");

// =========================================
// Render Orders
// =========================================

function renderOrders() {

    if (orders.length === 0) {

        document.querySelector(".orders-section").style.display = "none";

        emptyOrders.style.display = "block";

        return;

    }

    ordersContainer.innerHTML = "";

    orders.slice().reverse().forEach(order => {

        let itemsHTML = "";

        order.items.forEach(item => {

            itemsHTML += `

            <div class="order-item">

                <div>

                    <div class="item-name">

                        ${item.name}

                    </div>

                    <div class="item-qty">

                        Qty : ${item.quantity}

                    </div>

                </div>

                <div class="item-price">

                    ₹${item.price * item.quantity}

                </div>

            </div>

            `;

        });

        ordersContainer.innerHTML += `

        <div class="order-card">

            <div class="order-top">

                <div>

                    <div class="order-id">

                        Order #${order.id}

                    </div>

                    <div class="order-date">

                        ${order.date}

                    </div>

                </div>

                <div class="order-status">

                    Confirmed

                </div>

            </div>

            <div class="customer-info">

                <h3>

                    Delivery Details

                </h3>

                <p>

                    <strong>Name :</strong>

                    ${order.customer.name}

                </p>

                <p>

                    <strong>Email :</strong>

                    ${order.customer.email}

                </p>

                <p>

                    <strong>Phone :</strong>

                    ${order.customer.phone}

                </p>

                <p>

                    <strong>Address :</strong>

                    ${order.customer.address}

                </p>

                <p>

                    <strong>Payment :</strong>

                    ${order.payment}

                </p>

            </div>

            <div class="order-items">

                ${itemsHTML}

            </div>

            <div class="order-total">

                <span>

                    Grand Total

                </span>

                <span>

                    ₹${order.total}

                </span>

            </div>

        </div>

        `;

    });

}

// =========================================
// Cart Badge
// =========================================

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(item => {

        total += item.quantity;

    });

    if (cartCount) {

        cartCount.innerHTML = total;

    }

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
// Initialize
// =========================================

window.addEventListener("DOMContentLoaded", () => {

    renderOrders();

    updateCartCount();

});