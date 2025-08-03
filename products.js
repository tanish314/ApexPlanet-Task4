let filtered = [...products];

function displayProducts(list) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating} ⭐</p>
      <button onclick="viewDetails(${p.id})">View Details</button>
    `;
    container.appendChild(card);
  });
}

function filterProducts() {
  const category = document.getElementById("category").value;
  filtered = category === "all" ? [...products] : products.filter(p => p.category === category);
  sortProducts();
}

function sortProducts() {
  const sortBy = document.getElementById("sort").value;
  const sorted = [...filtered].sort((a, b) =>
    sortBy === "low" ? a.price - b.price : b.price - a.price
  );
  displayProducts(sorted);
}

function viewDetails(id) {
  window.location.href = `product-details.html?id=${id}`;
}

window.onload = () => {
  filterProducts();
};
