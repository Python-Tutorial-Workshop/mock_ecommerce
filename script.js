const API_BASE = "https://api.escuelajs.co/api/v1/products";
const container = document.getElementById("product-list");
const input = document.getElementById("search-input");
const btn = document.getElementById("search-btn");

async function loadProducts(keyword = "") {
  container.innerHTML = "<p>Loading ...</p>";
  try {
    let url = keyword
      ? `${API_BASE}/?title=${encodeURIComponent(keyword)}`
      : `${API_BASE}?offset=0&limit=12`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = await res.json();

    if (!Array.isArray(products) || products.length === 0) {
      container.innerHTML = "<p>No related products</p>";
      return;
    }

    container.innerHTML = "";
    products.forEach(p => {
      const imgSrc = Array.isArray(p.images) && p.images[0]
        ? p.images[0]
        : 'https://via.placeholder.com/300x200?text=No+Image';

      const col = document.createElement("div");
      col.className = "col mb-5";

      col.innerHTML = `
        <div class="card h-100">
          <img class="card-img-top" src="${imgSrc}" alt="${p.title}">
          <div class="card-body p-4">
            <div class="text-center">
              <h5 class="fw-bolder">${p.title}</h5>
              $${p.price}
            </div>
          </div>
        </div>
      `;
      container.appendChild(col);
    });
  } catch (err) {
    container.innerHTML = `<p style="color:red;">Data Load Failed：${err.message}</p>`;
    console.error(err);
  }
}

loadProducts();

btn.addEventListener("click", () => {
  const keyword = input.value.trim();
  loadProducts(keyword);
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const keyword = input.value.trim();
    loadProducts(keyword);
  }
});