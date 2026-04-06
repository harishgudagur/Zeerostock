async function search() {
  const resultsDiv = document.getElementById("results");
  const loading = document.getElementById("loading");

  try {
    const q = document.getElementById("q").value;
    const category = document.getElementById("category").value;
    const minPrice = document.getElementById("minPrice").value;
    const maxPrice = document.getElementById("maxPrice").value;

    loading.classList.remove("hidden");
    resultsDiv.innerHTML = "";

    const params = new URLSearchParams();

    if (q) params.append("q", q);
    if (category) params.append("category", category);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);

    const res = await fetch(`/search?${params}`);

    if (!res.ok) {
      throw new Error("Server error");
    }

    const data = await res.json();

    loading.classList.add("hidden");

    if (!data.length) {
      resultsDiv.innerHTML = `<div class="no-results">No results found 😢</div>`;
      return;
    }

    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${item.productName}</h3>
        <p><strong>Category:</strong> ${item.category}</p>
        <p><strong>Price:</strong> ₹${item.price}</p>
        <p><strong>Supplier:</strong> ${item.supplier}</p>
      `;

      resultsDiv.appendChild(card);
    });

  } catch (error) {
    loading.classList.add("hidden");

    resultsDiv.innerHTML = `
      <div class="no-results">Error fetching data ⚠️</div>
    `;
  }
}