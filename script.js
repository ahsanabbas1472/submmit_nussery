
// =====================================
// SUBMMIT NURSERY - MAIN JAVASCRIPT
// =====================================

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    menuToggle.innerHTML = navbar.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// SHOPPING CART
let cart = [];

const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
}

function hideCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);

// ADD PRODUCTS
document.querySelectorAll(".quick-add").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name,
                price,
                quantity: 1
            });
        }

        updateCart();

        button.innerHTML = '<i class="fa-solid fa-check"></i>';

        setTimeout(() => {
            button.innerHTML = "+";
        }, 900);
    });
});

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    let totalQuantity = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>QAR ${item.price} × ${item.quantity}</p>
                </div>
                <div>
                    <strong>QAR ${item.price * item.quantity}</strong>
                    <button onclick="removeProduct(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = `QAR ${totalPrice.toLocaleString()}`;
}

// REMOVE PRODUCT
function removeProduct(index) {
    cart.splice(index, 1);
    updateCart();
}

// CHECKOUT / ENQUIRY DEMO
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add some plants first.");
        return;
    }

    let message = "SUBMMIT NURSERY PRODUCT ENQUIRY\n\n";

    cart.forEach(item => {
        message += `${item.name} - Quantity: ${item.quantity}\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `\nTotal: QAR ${total}`;

    alert(message + "\n\nThis is a demo enquiry. Connect an order system to submit it.");
});

// CONTACT FORM DEMO
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your enquiry demo has been completed.";

    console.log({
        name,
        email,
        service,
        message
    });

    contactForm.reset();
});

// SEARCH
document.getElementById("searchBtn").addEventListener("click", () => {
    const search = prompt("What are you looking for?");

    if (!search || !search.trim()) return;

    const query = search.toLowerCase().trim();

    const matches = [...document.querySelectorAll(".product-card")]
        .filter(card => card.textContent.toLowerCase().includes(query));

    if (matches.length > 0) {
        matches[0].scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        alert("No matching products found in the displayed collection.");
    }
});

// INITIALIZE
updateCart();

console.log("SUBMMIT NURSERY website loaded successfully!");

async function loadProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const products = await response.json();

        console.log(products);

    } catch (error) {
        console.error("Error:", error);
    }
}

loadProducts();
