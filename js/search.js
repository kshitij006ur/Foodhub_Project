// =========================================
// FoodHub Search Utility
// =========================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", searchFood);

}

// =========================================
// Search Function
// =========================================

function searchFood() {

    const keyword = searchInput.value.trim().toLowerCase();

    // Restaurant Cards
    const restaurantCards = document.querySelectorAll(".restaurant-card");

    restaurantCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const cuisine = card.querySelector(".cuisine")
            ? card.querySelector(".cuisine").textContent.toLowerCase()
            : "";

        if (
            title.includes(keyword) ||
            cuisine.includes(keyword)
        ) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

    // Food Cards
    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelector("p")
            ? card.querySelector("p").textContent.toLowerCase()
            : "";

        if (
            title.includes(keyword) ||
            description.includes(keyword)
        ) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}

// =========================================
// Clear Search
// =========================================

function clearSearch() {

    if (!searchInput) return;

    searchInput.value = "";

    searchFood();

}

// =========================================
// Auto Focus
// =========================================

window.addEventListener("DOMContentLoaded", () => {

    if (searchInput) {

        searchInput.focus();

    }

});

console.log("Search Utility Loaded");