// =========================================
// FoodHub Restaurant Details Page
// =========================================

let restaurantData = [];
let foodData = [];

const restaurantImage = document.getElementById("restaurantImage");
const restaurantName = document.getElementById("restaurantName");
const restaurantCategory = document.getElementById("restaurantCategory");
const restaurantRating = document.getElementById("restaurantRating");
const restaurantTime = document.getElementById("restaurantTime");
const restaurantPrice = document.getElementById("restaurantPrice");
const restaurantOffer = document.getElementById("restaurantOffer");

const menuGrid = document.getElementById("menuGrid");

// =========================================

const urlParams = new URLSearchParams(window.location.search);

const restaurantId = Number(urlParams.get("id"));

// =========================================

async function loadRestaurant() {

    try {

        const restaurantResponse =
            await fetch("./data/restaurants.json?v=3");

        restaurantData =
            await restaurantResponse.json();

        const foodResponse =
            await fetch("./data/foods.json?v=3");

        foodData =
            await foodResponse.json();

        const restaurant =
            restaurantData.find(r => r.id === restaurantId);

        if (!restaurant) {

            restaurantName.innerHTML =
                "Restaurant Not Found";

            return;

        }

        displayRestaurant(restaurant);

        displayFoods(restaurantId);

    }

    catch (err) {

        console.log(err);

    }

}

// =========================================

function displayRestaurant(restaurant) {

    restaurantImage.onerror = () => { restaurantImage.src = 'assets/images/restaurant_pizza_1784194424657.png'; };
    restaurantImage.src =
        restaurant.image;

    restaurantName.innerHTML =
        restaurant.name;

    restaurantCategory.innerHTML =
        restaurant.category;

    restaurantRating.innerHTML =
        "⭐ " + restaurant.rating;

    restaurantTime.innerHTML =
        "🕒 " + restaurant.deliveryTime;

    restaurantPrice.innerHTML =
        restaurant.price;

    restaurantOffer.innerHTML =
        "🎁 " + restaurant.offer;

}

// =========================================

function displayFoods(id) {

    const foods =
        foodData.filter(food =>
            food.restaurantId === id);

    menuGrid.innerHTML = "";

    foods.forEach(food => {

        menuGrid.innerHTML +=

        `
        <div class="food-card">

            <img
                src="${food.image}"
                onerror="this.src='assets/images/restaurant_pizza_1784194424657.png'"
                alt="${food.name}">

            <div class="food-info">

                <h3>

                    ${food.name}

                </h3>

                <p>

                    ${food.description}

                </p>

                <div class="food-meta">

                    <span>

                        ⭐ ${food.rating}

                    </span>

                    <span class="${food.veg ? 'badge veg' : 'badge nonveg'}">

                        ${food.veg ? 'Veg' : 'Non Veg'}

                    </span>

                </div>

                <div class="food-price">

                    ₹${food.price}

                </div>

                <button

                    class="btn"

                    onclick="addToCart(${food.id})">

                    Add To Cart

                </button>

            </div>

        </div>

        `;

    });

}
// =========================================
// Add Item To Cart
// =========================================

function addToCart(foodId) {

    const food = foodData.find(item => item.id === foodId);

    if (!food) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: food.id,
            restaurantId: food.restaurantId,
            name: food.name,
            price: food.price,
            image: food.image,
            quantity: 1

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showToast(`${food.name} added to cart!`);

}

// =========================================
// Update Cart Count
// =========================================

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    cartCount.textContent = totalItems;

}

// =========================================
// Dark Mode
// =========================================

const themeBtn = document.getElementById("theme-btn");

function applyTheme() {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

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

    updateCartCount();

    loadRestaurant();

});