# Zeerostock Inventory Search System

## 📌 Overview
This project is a simple inventory search system that allows users to find products based on:
- Product name (partial, case-insensitive)
- Category
- Price range (min & max)

It helps users quickly filter and locate relevant items from inventory.

---

## ⚙️ Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Data Source: Static JSON file

---

## 🚀 Features
- Search products by name (case-insensitive)
- Filter by category
- Filter by minimum and maximum price
- Combine multiple filters
- Display results in a clean card layout
- Show "No results found" when no matches exist

---

## 🔍 API Endpoint

### GET /search

### Query Parameters:
- `q` → product name
- `category` → category filter
- `minPrice` → minimum price
- `maxPrice` → maximum price

### Example:

/search?q=chair&category=Furniture&minPrice=100&maxPrice=500


---

## 🧠 Search Logic
1. Start with all inventory items
2. Apply filters step by step:
   - Product name (case-insensitive using `.toLowerCase()`)
   - Category match
   - Minimum price
   - Maximum price
3. Return filtered results

---

## ⚠️ Edge Cases Handled
- Empty search → returns all items
- No matches → shows "No results found"
- Invalid price range → handled in backend

---

## 📈 Performance Improvement (Future)
For large datasets:
- Use database indexing
- Add pagination
- Implement debounced search
- Use full-text search engine

---

## ▶️ How to Run Locally

1. Clone the repository
2. Navigate to backend folder:

cd backend

3. Install dependencies:

npm install

4. Run server:

node server.js

5. Open browser:

http://localhost:5000


---

## 📸 Output
- Search UI with filters
- Results displayed in cards/list format