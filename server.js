const express = require("express");
const cors = require("cors");
const path = require("path");
const data = require("./data.json");

const app = express();

app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

app.get("/search", (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  let results = data;

  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: "Invalid price range" });
  }

  if (q) {
    results = results.filter(item =>
      item.productName.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (category) {
    results = results.filter(item =>
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (minPrice) results = results.filter(item => item.price >= minPrice);
  if (maxPrice) results = results.filter(item => item.price <= maxPrice);

  res.json(results);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));