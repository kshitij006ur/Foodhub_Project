<div align="center">
  <img src="https://img.icons8.com/color/96/000000/hamburger.png" alt="FoodHub Logo" />
  <h1>🍔 FoodHub</h1>
  <p><strong>Responsive Food Ordering Web Application built with HTML, CSS and JavaScript</strong></p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </p>
</div>

---

## 🍕 About The Project

**FoodHub** is a responsive food ordering web application built using HTML, CSS, and JavaScript. Users can browse restaurants, search dishes, filter by cuisine, manage their shopping cart, place mock orders, and view previous orders. The application uses Local Storage to persist user data without requiring a backend.

The project fetches data asynchronously, features a beautiful dark mode toggle, and includes an advanced dynamic cart system—all built strictly with vanilla web technologies (HTML, CSS, JavaScript) for maximum performance and zero overhead.

## ✨ Key Features

- 🌓 **Dark/Light Mode**: Seamlessly switch between themes with saved local storage preferences.
- 🛒 **Dynamic Shopping Cart**: Real-time cart updates, quantity adjustments, and custom toast notifications.
- 🔍 **Live Search & Filtering**: Instantly search restaurants or filter them by popular categories (Pizza, Burger, Chinese, etc.).
- 📱 **Fully Responsive**: A fluid design that looks perfect on desktops, tablets, and smartphones.
- 🎨 **Premium UI/UX**: Custom micro-animations, glassmorphism elements, and highly realistic 4K food imagery.
- 💾 **Local Storage Persistence**: Cart and theme data are reliably stored on the client side.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps:

### Prerequisites
You don't need any complex build tools like Node or Webpack! All you need is a local web server to fetch the JSON data correctly.

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/kshitij006ur/FoodHub_project.git
   ```
2. Navigate to the project directory
   ```sh
   cd FoodHub_project
   ```
3. Start a local server (Requires Python)
   ```sh
   python3 -m http.server 8080
   ```
4. Open your browser and navigate to:
   ```text
   http://localhost:8080
   ```

## 📂 Project Structure

```text
FoodHub
├── index.html           # Landing page
├── restaurants.html     # Restaurant listing & search
├── restaurant.html      # Individual restaurant menu
├── cart.html            # Shopping cart overview
├── checkout.html        # Checkout & payment form
├── orders.html          # Order history page
│
├── css/                 # Vanilla CSS stylesheets
├── js/                  # Vanilla JavaScript logic (Cart, Theme, Data Fetching)
├── data/                # JSON mocked APIs (foods.json, restaurants.json)
└── assets/              # Premium 4K images & icons
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/kshitij006ur/FoodHub_project/issues).

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---
<div align="center">
  <sub>Made by Kshitij</sub>
</div>