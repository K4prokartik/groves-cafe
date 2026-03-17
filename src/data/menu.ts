export const menuItems: MenuItem[] = [
  // Coffee
  { id: "1", name: "Flat White", description: "Velvety microfoam, double ristretto", price: 180, category: "coffee", calories: 120, available: true, tags: ["dairy"] },
  { id: "2", name: "Oat Latte", description: "Oatly barista, single origin espresso", price: 200, category: "coffee", calories: 150, available: true, tags: ["dairy-free"] },
  { id: "4", name: "Americano", description: "Double shot, long black style", price: 140, category: "coffee", calories: 10, available: true },
  { id: "5", name: "Cappuccino", description: "Equal parts foam, milk, espresso", price: 180, category: "coffee", calories: 130, available: false, availableAt: "11 AM" },
  { id: "16", name: "Espresso", description: "Rich single or double shot", price: 120, category: "coffee", calories: 5, available: true },
  { id: "17", name: "Mocha", description: "Espresso, chocolate, steamed milk", price: 220, category: "coffee", calories: 290, available: true, tags: ["dairy"] },

  // Cold Coffee
  { id: "3", name: "Cold Brew", description: "18-hour steep, smooth & bold", price: 160, category: "cold-coffee", calories: 5, available: true, tags: ["dairy-free"] },
  { id: "18", name: "Iced Latte", description: "Chilled espresso with cold milk over ice", price: 180, category: "cold-coffee", calories: 130, available: true },
  { id: "19", name: "Iced Caramel Macchiato", description: "Vanilla, milk, espresso, caramel drizzle", price: 220, category: "cold-coffee", calories: 250, available: true, tags: ["dairy"] },
  { id: "20", name: "Frappe", description: "Blended iced coffee with cream", price: 200, category: "cold-coffee", calories: 320, available: true },

  // Tea
  { id: "6", name: "Matcha Latte", description: "Ceremonial grade, oat milk", price: 220, category: "tea", calories: 180, available: true, tags: ["dairy-free"] },
  { id: "7", name: "Earl Grey", description: "Bergamot blend, loose leaf", price: 120, category: "tea", calories: 0, available: true },
  { id: "8", name: "Chai Latte", description: "House-spiced, steamed whole milk", price: 180, category: "tea", calories: 200, available: true },
  { id: "21", name: "Green Tea", description: "Japanese sencha, delicate & fresh", price: 120, category: "tea", calories: 0, available: true },

  // Shakes
  { id: "22", name: "Chocolate Shake", description: "Rich Belgian chocolate, whipped cream", price: 250, category: "shakes", calories: 480, available: true },
  { id: "23", name: "Strawberry Shake", description: "Fresh strawberries, vanilla ice cream", price: 250, category: "shakes", calories: 420, available: true },
  { id: "24", name: "Oreo Shake", description: "Crushed Oreo, chocolate drizzle", price: 270, category: "shakes", calories: 520, available: true },
  { id: "25", name: "Mango Shake", description: "Fresh Alphonso mango, creamy blend", price: 240, category: "shakes", calories: 380, available: true },

  // Snacks
  { id: "26", name: "Club Sandwich", description: "Triple-decker, chicken, veggies", price: 260, category: "snacks", calories: 450, available: true },
  { id: "27", name: "Cheese Burger", description: "Angus beef patty, cheddar, brioche bun", price: 300, category: "snacks", calories: 580, available: true },
  { id: "28", name: "Loaded Fries", description: "Cheese sauce, jalapeños, bacon bits", price: 220, category: "snacks", calories: 420, available: true },
  { id: "29", name: "Panini", description: "Grilled chicken, pesto, mozzarella", price: 240, category: "snacks", calories: 380, available: true },

  // Pastries
  { id: "9", name: "Almond Croissant", description: "Twice-baked, frangipane filling", price: 160, category: "pastries", calories: 380, available: true },
  { id: "13", name: "Pain au Chocolat", description: "Dark chocolate, flaky layers", price: 150, category: "pastries", calories: 340, available: true },
  { id: "14", name: "Cinnamon Roll", description: "Cream cheese glaze, fresh baked", price: 200, category: "pastries", calories: 450, available: true },
  { id: "30", name: "Blueberry Muffin", description: "Loaded with fresh blueberries", price: 140, category: "pastries", calories: 310, available: true },

  // Desserts
  { id: "31", name: "Chocolate Brownie", description: "Fudgy, warm, with vanilla ice cream", price: 220, category: "desserts", calories: 480, available: true },
  { id: "32", name: "Tiramisu", description: "Classic Italian, mascarpone, espresso", price: 250, category: "desserts", calories: 420, available: true },
  { id: "33", name: "Cheesecake", description: "New York style, berry compote", price: 240, category: "desserts", calories: 450, available: true },
  { id: "34", name: "Affogato", description: "Vanilla gelato drowned in espresso", price: 200, category: "desserts", calories: 280, available: true },

  // Breakfast
  { id: "10", name: "Sourdough Toast", description: "Avocado, chili flakes, poached egg", price: 260, category: "breakfast", calories: 420, available: true },
  { id: "11", name: "Granola Bowl", description: "Greek yogurt, seasonal fruits, honey", price: 220, category: "breakfast", calories: 350, available: true, tags: ["dairy"] },
  { id: "35", name: "Eggs Benedict", description: "Poached eggs, hollandaise, English muffin", price: 300, category: "breakfast", calories: 520, available: true },
  { id: "36", name: "Pancake Stack", description: "Fluffy pancakes, maple syrup, berries", price: 250, category: "breakfast", calories: 480, available: true },

  // Smoothies
  { id: "12", name: "Berry Smoothie", description: "Blueberry, banana, almond milk", price: 220, category: "smoothies", calories: 220, available: true, tags: ["dairy-free"] },
  { id: "15", name: "Green Smoothie", description: "Spinach, mango, coconut water", price: 230, category: "smoothies", calories: 180, available: true, tags: ["dairy-free"] },
  { id: "37", name: "Tropical Smoothie", description: "Pineapple, passion fruit, coconut", price: 240, category: "smoothies", calories: 240, available: true, tags: ["dairy-free"] },
];

export const categories = [
  { id: "popular", label: "Popular", emoji: "🔥" },
  { id: "coffee", label: "Coffee", emoji: "☕" },
  { id: "cold-coffee", label: "Cold Coffee", emoji: "🧊" },
  { id: "tea", label: "Tea", emoji: "🍵" },
  { id: "shakes", label: "Shakes", emoji: "🥤" },
  { id: "snacks", label: "Snacks", emoji: "🍔" },
  { id: "pastries", label: "Pastries", emoji: "🥐" },
  { id: "desserts", label: "Desserts", emoji: "🍰" },
  { id: "breakfast", label: "Breakfast", emoji: "🍳" },
  { id: "smoothies", label: "Smoothies", emoji: "🥭" }
];

export const popularIds = ["1", "2", "9", "10", "6", "22", "31", "26"];