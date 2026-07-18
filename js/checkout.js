// =========================================
// FoodHub Checkout Page
// =========================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const orderItems = document.getElementById("orderItems");

const subtotal = document.getElementById("subtotal");

const gst = document.getElementById("gst");

const grandTotal = document.getElementById("grandTotal");

const cartCount = document.getElementById("cart-count");

// =========================================
// Render Order Summary
// =========================================

function renderOrder() {

    orderItems.innerHTML = "";

    let itemTotal = 0;

    cart.forEach(item => {

        itemTotal += item.price * item.quantity;

        orderItems.innerHTML += `

        <div class="order-item">

            <div>

                <div class="order-name">

                    ${item.name}

                </div>

                <small>

                    Qty : ${item.quantity}

                </small>

            </div>

            <div class="order-price">

                ₹${item.price * item.quantity}

            </div>

        </div>

        `;

    });

    const gstAmount = Math.round(itemTotal * 0.05);

    const delivery = cart.length ? 40 : 0;

    const total = itemTotal + gstAmount + delivery;

    subtotal.innerHTML = `₹${itemTotal}`;

    gst.innerHTML = `₹${gstAmount}`;

    grandTotal.innerHTML = `₹${total}`;

}

// =========================================
// Cart Badge
// =========================================

function updateCartCount() {

    let total = 0;

    cart.forEach(item => {

        total += item.quantity;

    });

    if(cartCount){

        cartCount.innerHTML = total;

    }

}

// =========================================
// Theme
// =========================================

const themeBtn = document.getElementById("theme-btn");

if(localStorage.getItem("theme")=="dark"){

    document.body.classList.add("dark");

    if(themeBtn){

        themeBtn.innerHTML="<i class='fa-solid fa-sun'></i>";

    }

}

if(themeBtn){

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML="<i class='fa-solid fa-sun'></i>";

    }

    else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML="<i class='fa-solid fa-moon'></i>";

    }

});

}
// =========================================
// Place Order
// =========================================

const placeOrderBtn = document.getElementById("placeOrderBtn");

if(placeOrderBtn){

placeOrderBtn.addEventListener("click",()=>{

    const name=document.getElementById("name").value.trim();

    const email=document.getElementById("email").value.trim();

    const phone=document.getElementById("phone").value.trim();

    const address=document.getElementById("address").value.trim();

    const payment=document.getElementById("payment").value;

    if(cart.length===0){

        showToast("Your cart is empty!");

        return;

    }

    if(name==="" || email==="" || phone==="" || address===""){

        showToast("Please fill all the fields.");

        return;

    }

    let itemTotal=0;

    cart.forEach(item=>{

        itemTotal+=item.price*item.quantity;

    });

    const gstAmount=Math.round(itemTotal*0.05);

    const deliveryFee=40;

    const total=itemTotal+gstAmount+deliveryFee;

    const order={

        id:Date.now(),

        customer:{
            name,
            email,
            phone,
            address
        },

        payment,

        items:[...cart],

        subtotal:itemTotal,

        gst:gstAmount,

        deliveryFee,

        total,

        date:new Date().toLocaleString()

    };

    const orders=JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders",JSON.stringify(orders));

    localStorage.removeItem("cart");

    showToast("🎉 Order Placed Successfully!");

    window.location.href="orders.html";

});

}

// =========================================
// Initialize Page
// =========================================

window.addEventListener("DOMContentLoaded",()=>{

    renderOrder();

    updateCartCount();

});