// =====================================
// SUBMMIT NURSERY - MAIN JAVASCRIPT
// =====================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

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

}


// =====================================
// SHOPPING CART
// =====================================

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

if (cartBtn) {
    cartBtn.addEventListener("click", openCart);
}

if (closeCart) {
    closeCart.addEventListener("click", hideCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", hideCart);
}


// =====================================
// ADD PRODUCTS TO CART
// =====================================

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

        button.classList.add("added");

        setTimeout(() => {

            button.innerHTML = "+";
            button.classList.remove("added");

        }, 900);

    });

});


// =====================================
// UPDATE CART
// =====================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartCount || !cartTotal) return;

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


// =====================================
// REMOVE PRODUCT
// =====================================

function removeProduct(index) {

    cart.splice(index, 1);

    updateCart();

}


// =====================================
// CHECKOUT / ENQUIRY
// =====================================

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty. Please add some plants first.");

            return;

        }

        let message = "SUBMMIT NURSERY PRODUCT ENQUIRY\n\n";

        cart.forEach(item => {

            message += `${item.name} - Quantity: ${item.quantity}\n`;

        });

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        message += `\nTotal: QAR ${total}`;

        alert(
            message +
            "\n\nThis is a demo enquiry. Connect an order system to submit it."
        );

    });

}


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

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

}


// =====================================
// SEARCH
// =====================================

const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        const search = prompt("What are you looking for?");

        if (!search || !search.trim()) return;

        const query = search.toLowerCase().trim();

        const matches = [...document.querySelectorAll(".product-card")]
            .filter(card =>
                card.textContent.toLowerCase().includes(query)
            );

        if (matches.length > 0) {

            matches[0].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        } else {

            alert("No matching products found in the displayed collection.");

        }

    });

}


// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        return;

    }

    const animationElements = document.querySelectorAll(`

        .trust-strip > div,

        .about-image,
        .about-content,

        .section-heading,

        .category-card,

        .product-card,

        .outdoor-content,
        .outdoor-image,

        .service-card,

        .landscape-content,
        .landscape-section > img,

        .project-grid > div,

        .cta-section > *,

        .contact-content,
        .contact-form,

        .footer-main > div

    `);

    document.documentElement.classList.add("js-animation-ready");

    const animationObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );

    animationElements.forEach(function (element) {

        element.classList.add("reveal-animation");

        animationObserver.observe(element);

    });

});


// =====================================
// LOAD PRODUCTS FROM FLASK BACKEND
// =====================================

async function loadProducts() {

    try {

        const response = await fetch("/http://127.0.0.1:5000/api/products");

        if (!response.ok) {

            throw new Error("Failed to load products");

        }

        const products = await response.json();

        console.log("Products loaded:", products);

    } catch (error) {

        console.error("Error loading products:", error);

    }

}


// =====================================
// INITIALIZE WEBSITE
// =====================================

updateCart();

loadProducts();

console.log("SUBMMIT NURSERY website loaded successfully!");