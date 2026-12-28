
// =====================================
// SUBMMIT NURSERY - ADMIN DASHBOARD
// =====================================

// Default nursery products
const defaultProducts = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 120,
    stock: 15,
    image: ""
  },
  {
    id: 2,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 85,
    stock: 4,
    image: ""
  },
  {
    id: 3,
    name: "Fiddle Leaf Fig",
    category: "Indoor Plants",
    price: 180,
    stock: 12,
    image: ""
  },
  {
    id: 4,
    name: "Rose Plant",
    category: "Flowering Plants",
    price: 65,
    stock: 3,
    image: ""
  }
];

// Load saved products or use default products
let products;

try {
  const savedProducts = localStorage.getItem("submmitProducts");
  products = savedProducts
    ? JSON.parse(savedProducts)
    : defaultProducts;
} catch (error) {
  products = defaultProducts;
}

// Load activity history
let activities;

try {
  activities = JSON.parse(
    localStorage.getItem("submmitActivities") || "[]"
  );
} catch (error) {
  activities = [];
}

// HTML elements
const productTable = document.getElementById("productTable");
const productModal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");

const totalProducts = document.getElementById("totalProducts");
const totalStock = document.getElementById("totalStock");
const lowStock = document.getElementById("lowStock");
const inventoryValue = document.getElementById("inventoryValue");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const activityList = document.getElementById("activityList");

// Save data in browser storage
function saveData() {
  localStorage.setItem(
    "submmitProducts",
    JSON.stringify(products)
  );

  localStorage.setItem(
    "submmitActivities",
    JSON.stringify(activities)
  );
}

// Prevent HTML from being inserted as markup
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

// Add activity message
function addActivity(message) {
  activities.unshift({
    message,
    date: new Date().toLocaleString()
  });

  activities = activities.slice(0, 8);

  saveData();
  renderActivities();
}

// Update dashboard statistics
function updateStats() {
  const total = products.length;

  const stock = products.reduce(
    (sum, product) => sum + Number(product.stock),
    0
  );

  const low = products.filter(
    product => Number(product.stock) <= 5
  ).length;

  const value = products.reduce(
    (sum, product) =>
      sum + Number(product.price) * Number(product.stock),
    0
  );

  totalProducts.textContent = total;
  totalStock.textContent = stock;
  lowStock.textContent = low;

  inventoryValue.textContent =
    "QAR " + value.toLocaleString("en-QA", {
      maximumFractionDigits: 2
    });
}

// Display products in table
function renderProducts() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredProducts = products.filter(product => {
    const matchesName = product.name
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesName && matchesCategory;
  });

  if (filteredProducts.length === 0) {
    productTable.innerHTML = `
      <tr>
        <td colspan="6" class="empty-message">
          No products found.
        </td>
      </tr>
    `;
    return;
  }

  productTable.innerHTML = filteredProducts.map(product => {
    const stock = Number(product.stock);

    const status = stock <= 5
      ? `<span class="stock-badge low">Low Stock</span>`
      : `<span class="stock-badge">In Stock</span>`;

    const image = product.image
      ? escapeHTML(product.image)
      : "";

    return `
      <tr>
        <td>
          <div class="product-cell">
            <img
              src="${image}"
              alt="${escapeHTML(product.name)}"
              onerror="this.style.visibility='hidden'"
            >
            <span>${escapeHTML(product.name)}</span>
          </div>
        </td>

        <td>${escapeHTML(product.category)}</td>

        <td>QAR ${Number(product.price).toFixed(2)}</td>

        <td>${stock}</td>

        <td>${status}</td>

        <td>
          <button
            class="action-btn edit-btn"
            data-action="edit"
            data-id="${product.id}"
            title="Edit product"
          >
            <i class="fa-solid fa-pen"></i>
          </button>

          <button
            class="action-btn delete-btn"
            data-action="delete"
            data-id="${product.id}"
            title="Delete product"
          >
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Display activity history
function renderActivities() {
  if (activities.length === 0) {
    activityList.innerHTML = `
      <p class="empty-message">No activity yet.</p>
    `;
    return;
  }

  activityList.innerHTML = activities.map(activity => `
    <div class="activity-item">
      <div class="activity-icon">
        <i class="fa-solid fa-leaf"></i>
      </div>

      <div>
        <strong>${escapeHTML(activity.message)}</strong>
        <p>${escapeHTML(activity.date)}</p>
      </div>
    </div>
  `).join("");
}

// Refresh dashboard
function refreshDashboard() {
  updateStats();
  renderProducts();
  renderActivities();
}

// Open product modal
function openModal(product = null) {
  productForm.reset();

  document.getElementById("productId").value =
    product ? product.id : "";

  document.getElementById("modalTitle").textContent =
    product ? "Edit Product" : "Add New Product";

  document.getElementById("saveProductBtn").textContent =
    product ? "Update Product" : "Save Product";

  if (product) {
    document.getElementById("productName").value =
      product.name;

    document.getElementById("productCategory").value =
      product.category;

    document.getElementById("productPrice").value =
      product.price;

    document.getElementById("productStock").value =
      product.stock;

    document.getElementById("productImage").value =
      product.image || "";
  }

  productModal.classList.add("show");
}

// Close product modal
function closeModal() {
  productModal.classList.remove("show");
  productForm.reset();
}

// Add or update product
productForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const id = document.getElementById("productId").value;

  const name = document.getElementById("productName").value.trim();

  const category =
    document.getElementById("productCategory").value;

  const price =
    Number(document.getElementById("productPrice").value);

  const stock =
    Number(document.getElementById("productStock").value);

  const image =
    document.getElementById("productImage").value.trim();

  if (
    !name ||
    !Number.isFinite(price) ||
    !Number.isInteger(stock) ||
    price < 0 ||
    stock < 0
  ) {
    alert("Please enter valid product information.");
    return;
  }

  if (id) {
    // Update existing product
    const product = products.find(
      item => String(item.id) === id
    );

    if (!product) return;

    product.name = name;
    product.category = category;
    product.price = price;
    product.stock = stock;
    product.image = image;

    addActivity(`Updated product: ${name}`);

  } else {
    // Add new product
    const newProduct = {
      id: Date.now(),
      name,
      category,
      price,
      stock,
      image
    };

    products.push(newProduct);

    addActivity(`Added new product: ${name}`);
  }

  saveData();
  refreshDashboard();
  closeModal();
});

// Edit and delete buttons
productTable.addEventListener("click", function(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  const product = products.find(item => item.id === id);

  if (!product) return;

  if (action === "edit") {
    openModal(product);
  }

  if (action === "delete") {
    const confirmed = confirm(
      `Are you sure you want to delete ${product.name}?`
    );

    if (!confirmed) return;

    products = products.filter(item => item.id !== id);

    addActivity(`Deleted product: ${product.name}`);

    saveData();
    refreshDashboard();
  }
});

// Search products
searchInput.addEventListener("input", renderProducts);

// Filter categories
categoryFilter.addEventListener("change", renderProducts);

// Modal buttons
document.getElementById("addProductBtn")
  .addEventListener("click", () => openModal());

document.getElementById("closeModal")
  .addEventListener("click", closeModal);

document.getElementById("cancelModal")
  .addEventListener("click", closeModal);

// Close modal by clicking outside
productModal.addEventListener("click", function(event) {
  if (event.target === productModal) {
    closeModal();
  }
});

// Mobile sidebar
document.getElementById("menuToggle")
  .addEventListener("click", function() {
    document.getElementById("sidebar")
      .classList.toggle("open");
  });

// Sidebar navigation
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function() {
    document.querySelectorAll(".nav-link")
      .forEach(item => item.classList.remove("active"));

    this.classList.add("active");

    document.getElementById("sidebar")
      .classList.remove("open");
  });
});

// Start dashboard
refreshDashboard();
