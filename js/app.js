// =========================================
// FoodHub Common App Script
// =========================================

// Theme Toggle
const themeBtn = document.getElementById("theme-btn");

function loadTheme() {

    const theme = localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add("dark");

        if (themeBtn) {

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        }

    }

}

loadTheme();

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
// Cart Badge
// =========================================

function updateCartBadge() {

    const badge = document.getElementById("cart-count");

    if (!badge) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let count = 0;

    cart.forEach(item => {

        count += item.quantity;

    });

    badge.innerHTML = count;

}

updateCartBadge();

// =========================================
// Scroll To Top
// =========================================

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

scrollBtn.className = "scroll-top";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.classList.add("show");

    }

    else {

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =========================================
// Current Year in Footer
// =========================================

const year = new Date().getFullYear();

document.querySelectorAll(".current-year").forEach(el => {

    el.textContent = year;

});

// =========================================
// Page Loaded
// =========================================

window.addEventListener("DOMContentLoaded", () => {

    console.log("FoodHub Loaded Successfully");

});