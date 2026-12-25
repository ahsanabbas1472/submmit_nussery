
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".product-card");
const search = document.getElementById("search");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "All";

function displayProducts() {
  const searchValue = search.value.toLowerCase();
  let visibleCount = 0;

  cards.forEach(card => {
    const category = card.dataset.category;
    const name = card.dataset.name.toLowerCase();

    const categoryMatch =
      selectedCategory === "All" || category === selectedCategory;

    const searchMatch = name.includes(searchValue);

    if (categoryMatch && searchMatch) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  emptyMessage.hidden = visibleCount !== 0;
}

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(filter => filter.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    displayProducts();
  });
});

search.addEventListener("input", displayProducts);

document.querySelectorAll(".cart-btn").forEach(button => {
  button.addEventListener("click", () => {
    const productName = button.dataset.name;

    alert(productName + " selected! Contact us to place your order.");
  });
});
