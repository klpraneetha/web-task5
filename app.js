// =====================
// Product Data
// =====================
const products = [
  { id: 1, name: "Smartphone", price: 19999, image: "https://via.placeholder.com/200x150?text=Phone" },
  { id: 2, name: "Laptop", price: 54999, image: "https://via.placeholder.com/200x150?text=Laptop" },
  { id: 3, name: "Headphones", price: 2999, image: "https://via.placeholder.com/200x150?text=Headphones" },
  { id: 4, name: "Watch", price: 4999, image: "https://via.placeholder.com/200x150?text=Watch" }
];

// =====================
// Select Elements
// =====================
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search");
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartSection = document.getElementById("cart");
const cartItemsDiv = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// =====================
// Cart State
// =====================
let cart = {}; // Example: {1: 2, 2:1}

// =====================
// Functions
// =====================

// Render Products
function renderProducts(filteredProducts = products) {
  productList.innerHTML = "";
  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

// Update Cart Count
function updateCartCount() {
  let count = Object.values(cart).reduce((a, b) => a + b, 0);
  cartCount.textContent = count;
}

// Add to Cart
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartCount();
  renderCart();
}

// Render Cart
function renderCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  for (let id in cart) {
    const product = products.find(p => p.id == id);
    const qty = cart[id];
    total += product.price * qty;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${product.name} (x${qty})</span>
      <button onclick="removeFromCart(${id})">Remove</button>
    `;
    cartItemsDiv.appendChild(div);
  }

  cartTotal.textContent = total > 0 ? "Total: ₹" + total : "Your cart is empty.";
}

// Remove from Cart
function removeFromCart(id) {
  if (cart[id]) {
    cart[id]--;
    if (cart[id] === 0) delete cart[id];
  }
  updateCartCount();
  renderCart();
}

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Checkout successful! (Simulation)");
  cart = {};
  updateCartCount();
  renderCart();
  cartSection.classList.add("hidden");
});

// =====================
// Event Listeners
// =====================

// Search
searchInput.addEventListener("input", e => {
  const keyword = e.target.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(keyword)
  );
  renderProducts(filtered);
});

// Toggle Cart
cartBtn.addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
  renderCart();
});

// =====================
// Init
// =====================
renderProducts();
