
let cart = [
    {
        id: 1,
        name: "Classic T-Shirt",
        price: 350,
        image: "img/product1.jpeg",
        quantity: 1
    },
    {
        id: 2,
        name: "Casual Shoes",
        price: 750,
        image: "img/product2.jpeg",
        quantity: 2
    }
];

let discountRate = 0;

const cartItems = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const shippingElement = document.getElementById("shipping");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");
const itemsCount = document.getElementById("items-count");
const emptyCart = document.getElementById("empty-cart");
const cartLayout = document.querySelector(".cart-layout");
const clearCartBtn = document.getElementById("clear-cart");
const couponInput = document.getElementById("coupon");
const applyCouponBtn = document.getElementById("apply-coupon");
const couponMessage = document.getElementById("coupon-message");
const checkoutBtn = document.getElementById("checkout-btn");

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartLayout.style.display = "none";
        emptyCart.style.display = "block";
        updateSummary();
        return;
    }

    cartLayout.style.display = "grid";
    emptyCart.style.display = "none";

    cart.forEach(function(product) {
        const productTotal = product.price * product.quantity;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <div class="product-info">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-details">
                    <h3>${product.name}</h3>
                    <button class="remove-btn" onclick="removeProduct(${product.id})">
                        Remove
                    </button>
                </div>
            </div>

            <div class="product-price">
                ${product.price} EGP
            </div>

            <div class="quantity-control">
                <button onclick="changeQuantity(${product.id}, -1)">-</button>
                <span>${product.quantity}</span>
                <button onclick="changeQuantity(${product.id}, 1)">+</button>
            </div>

            <div class="product-total">
                ${productTotal} EGP
            </div>
        `;

        cartItems.appendChild(item);
    });

    updateSummary();
}

function changeQuantity(id, change) {
    const product = cart.find(function(item) {
        return item.id === id;
    });

    if (product) {
        product.quantity += change;

        if (product.quantity <= 0) {
            removeProduct(id);
            return;
        }
    }

    displayCart();
}

function removeProduct(id) {
    cart = cart.filter(function(product) {
        return product.id !== id;
    });

    displayCart();
}

clearCartBtn.addEventListener("click", function() {
    cart = [];
    discountRate = 0;
    couponInput.value = "";
    couponMessage.textContent = "";
    displayCart();
});

function updateSummary() {
    let subtotal = 0;
    let count = 0;

    cart.forEach(function(product) {
        subtotal += product.price * product.quantity;
        count += product.quantity;
    });

    const shipping = subtotal > 0 ? 50 : 0;
    const discount = subtotal * discountRate;
    const total = subtotal + shipping - discount;

    subtotalElement.textContent = subtotal + " EGP";
    shippingElement.textContent = shipping + " EGP";
    discountElement.textContent = discount + " EGP";
    totalElement.textContent = total + " EGP";
    itemsCount.textContent = count + " Items";
}

applyCouponBtn.addEventListener("click", function() {
    const code = couponInput.value.trim().toUpperCase();

    if (code === "SHOP10") {
        discountRate = 0.10;
        couponMessage.textContent = "Coupon applied! 10% discount.";
        couponMessage.style.color = "#088178";
    } else {
        discountRate = 0;
        couponMessage.textContent = "Invalid coupon code.";
        couponMessage.style.color = "#c34d4d";
    }

    updateSummary();
});

checkoutBtn.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order is ready for checkout!");
});

displayCart();
