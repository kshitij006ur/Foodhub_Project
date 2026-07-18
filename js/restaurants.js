// ==========================================
// FoodHub Restaurants Page
// ==========================================

let restaurants = [];
let filteredRestaurants = [];

// DOM Elements
const restaurantGrid = document.getElementById("restaurantGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

// ==========================================
// Load Restaurant Data
// ==========================================

async function loadRestaurants() {

    try {

        const response = await fetch("./data/restaurants.json?v=3");

        restaurants = await response.json();

        filteredRestaurants = [...restaurants];

        displayRestaurants(filteredRestaurants);

    }

    catch (error) {

        console.error("Error Loading Restaurants:", error);

        restaurantGrid.innerHTML = `

            <h2 style="text-align:center; color:red; width:100%;">

                Failed to load restaurants.

            </h2>

        `;

    }

}

// ==========================================
// Display Restaurant Cards
// ==========================================

function displayRestaurants(data) {

    restaurantGrid.innerHTML = "";

    if (data.length === 0) {

        restaurantGrid.innerHTML = `

            <h2 style="text-align:center; width:100%;">

                No Restaurants Found

            </h2>

        `;

        return;

    }

    data.forEach((restaurant) => {

        restaurantGrid.innerHTML += `

        <div class="restaurant-card">

            <img src="${restaurant.image}" onerror="this.src='assets/images/restaurant_pizza_1784194424657.png'" alt="${restaurant.name}">

            <div class="restaurant-info">

                <h3>${restaurant.name}</h3>

                <p class="cuisine">

                    ${restaurant.category}

                </p>

                <div class="restaurant-meta">

                    <span>

                        ⭐ ${restaurant.rating}

                    </span>

                    <span>

                        ${restaurant.deliveryTime}

                    </span>

                </div>

                <p class="price">

                    ${restaurant.price}

                </p>

                <p style="color:#ff5200;font-weight:600;">

                    ${restaurant.offer}

                </p>

                <a

                    href="restaurant.html?id=${restaurant.id}"

                    class="btn">

                    View Menu

                </a>

            </div>

        </div>

        `;

    });

}

// ==========================================
// Search Restaurants
// ==========================================

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    filteredRestaurants = restaurants.filter((restaurant) => {

        return (

            restaurant.name.toLowerCase().includes(value)

            ||

            restaurant.category.toLowerCase().includes(value)

            ||

            restaurant.location.toLowerCase().includes(value)

        );

    });

    displayRestaurants(filteredRestaurants);

});

// ==========================================
// Category Filters
// ==========================================

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "All") {

            filteredRestaurants = [...restaurants];

        }

        else {

            filteredRestaurants = restaurants.filter((restaurant) => {

                return restaurant.category === category;

            });

        }

        displayRestaurants(filteredRestaurants);

    });

});
// ==========================================
// Update Cart Count
// ==========================================

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        cartCount.textContent = cart.length;

    }

}

// ==========================================
// Dark Mode
// ==========================================

const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    if (themeBtn) {

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

}

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

        }

        else {

            localStorage.setItem("theme", "light");

            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

        }

    });

}

// ==========================================
// Sort Restaurants
// ==========================================

function sortByRating() {

    filteredRestaurants.sort((a, b) => b.rating - a.rating);

    displayRestaurants(filteredRestaurants);

}

function sortByDeliveryTime() {

    filteredRestaurants.sort((a, b) => {

        return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);

    });

    displayRestaurants(filteredRestaurants);

}

// ==========================================
// Utility Functions
// ==========================================

function getRestaurantById(id) {

    return restaurants.find((restaurant) => restaurant.id == id);

}

// ==========================================
// Initialize Page
// ==========================================

window.addEventListener("DOMContentLoaded", () => {
    loadRestaurants().then(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get("category");
        if (category) {
            const btn = Array.from(filterButtons).find(b => b.dataset.category === category);
            if (btn) btn.click();
        }
    });
    updateCartCount();
});