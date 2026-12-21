// Sample data only. Not real prices.
export const platforms = [
  { id: "blinkit", name: "Blinkit", url: "https://blinkit.com/s/?q=" },
  { id: "zepto", name: "Zepto", url: "https://www.zepto.com/search?query=" },
  { id: "instamart", name: "Instamart", url: "https://www.swiggy.com/instamart/search?query=" },
  { id: "bigbasket", name: "BigBasket", url: "https://www.bigbasket.com/ps/?q=" },
  { id: "flipkart", name: "Flipkart Minutes", url: "https://www.flipkart.com/search?marketplace=HYPERLOCAL&q=" },
];

// prices follow the platform order above; null means unavailable
const rows = [
  ["Amul Taaza Milk", "Dairy", 1, "L", [72, 70, 74, 71, 73]],
  ["Amul Taaza Milk", "Dairy", 500, "ml", [37, 36, 38, 36, null]],
  ["Amul Butter", "Dairy", 100, "g", [62, 60, 62, 59, 61]],
  ["Aashirvaad Atta", "Staples", 5, "kg", [285, 279, 292, 265, 270]],
  ["Tata Salt", "Staples", 1, "kg", [28, 28, 30, 27, 29]],
  ["Onions", "Fruits and vegetables", 1, "kg", [44, 39, 47, 42, null]],
  ["Bananas", "Fruits and vegetables", 6, "pieces", [48, 45, 52, 50, 46]],
  ["Lay's Classic Salted", "Snacks", 50, "g", [20, 20, 20, 19, 20]],
  ["Coca-Cola", "Beverages", 750, "ml", [40, 38, 40, null, 39]],
  ["Surf Excel Easy Wash", "Household", 1, "kg", [150, 145, 155, 138, 142]],
  ["Colgate Strong Teeth", "Personal care", 200, "g", [118, 112, 120, 109, 115]],
];

export const products = rows.map(([name, category, qty, unit, prices], i) => ({
  id: i + 1, name, category, qty, unit, prices,
}));
