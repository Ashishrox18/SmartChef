/**
 * Smart Cooking Planner - Recipes and Substitutions Database
 * Baseline pricing is in USD ($). 1 person portion defaults.
 */

const CURRENCIES = {
  USD: { symbol: '$', rate: 1.0, name: 'US Dollar' },
  INR: { symbol: '₹', rate: 83.0, name: 'Indian Rupee' },
  EUR: { symbol: '€', rate: 0.92, name: 'Euro' }
};

const SUBSTITUTIONS = {
  'Butter': [
    { replaceWith: 'Coconut Oil', note: 'Vegan alternative, neutral or tropical flavor' },
    { replaceWith: 'Olive Oil', note: 'Healthy Veg/Vegan alternative' }
  ],
  'Milk': [
    { replaceWith: 'Almond Milk', note: 'Vegan & Nutty flavor' },
    { replaceWith: 'Oat Milk', note: 'Creamy vegan alternative' },
    { replaceWith: 'Soy Milk', note: 'High protein vegan alternative' }
  ],
  'Egg': [
    { replaceWith: 'Flaxseed Meal Egg (1 tbsp flax + 3 tbsp water)', note: 'Baking/binding vegan substitute' },
    { replaceWith: 'Scrambled Tofu', note: 'High protein vegan alternative for scrambled eggs' },
    { replaceWith: 'Applesauce', note: 'Sweet moistness substitute for baking' }
  ],
  'Paneer': [
    { replaceWith: 'Firm Tofu', note: 'Perfect plant-based swap with similar texture' }
  ],
  'Chicken Breast': [
    { replaceWith: 'Firm Tofu', note: 'High protein plant-based swap' },
    { replaceWith: 'Chickpeas', note: 'Fibrous and protein-rich vegetarian swap' },
    { replaceWith: 'Tempeh', note: 'Fermented soy alternative with nutty profile' }
  ],
  'Garlic': [
    { replaceWith: 'Asafoetida (Hing) - a pinch', note: 'Excellent Jain replacement providing sulfurous savoriness' }
  ],
  'Onion': [
    { replaceWith: 'Fennel Bulb (chopped)', note: 'Jain replacement offering crunch and texture' },
    { replaceWith: 'Cabbage (chopped core)', note: 'Provides volume and crunch for Jain cooking' }
  ],
  'Heavy Cream': [
    { replaceWith: 'Coconut Cream', note: 'Rich and creamy vegan alternative' },
    { replaceWith: 'Cashew Cream (soaked cashews blended with water)', note: 'Thick vegan cream base' }
  ],
  'Parmesan Cheese': [
    { replaceWith: 'Nutritional Yeast', note: 'Vegan cheese replacement with savory, nutty flavor' }
  ],
  'Noodles': [
    { replaceWith: 'Zucchini Noodles (Zoodles)', note: 'Low-carb Keto alternative' },
    { replaceWith: 'Rice Noodles', note: 'Gluten-Free alternative' }
  ],
  'Pasta': [
    { replaceWith: 'Gluten-Free Pasta', note: 'Gluten-Free swap' },
    { replaceWith: 'Spaghetti Squash', note: 'Low-carb Keto alternative' }
  ],
  'Bread': [
    { replaceWith: 'Gluten-Free Bread', note: 'Gluten-Free swap' },
    { replaceWith: 'Lettuce Wraps', note: 'Low-carb Keto alternative' }
  ],
  'Rice': [
    { replaceWith: 'Cauliflower Rice', note: 'Low-carb Keto/Grain-free alternative' },
    { replaceWith: 'Quinoa', note: 'Protein-rich grain alternative' }
  ]
};

const RECIPES = [
  // --- BREAKFASTS ---
  {
    id: 'b1',
    name: 'Avocado Toast with Tomatoes',
    mealType: 'breakfast',
    prepTime: 15,
    diets: ['veg', 'vegan', 'non-veg'],
    instructions: [
      'Toast the bread slices until golden brown and crisp.',
      'Mash the avocado in a bowl with a squeeze of lemon juice, salt, and pepper.',
      'Spread the mashed avocado evenly over the toasted bread.',
      'Top with sliced cherry tomatoes and a drizzle of olive oil.'
    ],
    ingredients: [
      { name: 'Bread', quantity: 2, unit: 'slices', pricePerUnit: 0.15, category: 'Bakery' },
      { name: 'Avocado', quantity: 0.5, unit: 'pcs', pricePerUnit: 1.00, category: 'Produce' },
      { name: 'Cherry Tomatoes', quantity: 50, unit: 'g', pricePerUnit: 0.006, category: 'Produce' },
      { name: 'Olive Oil', quantity: 10, unit: 'ml', pricePerUnit: 0.015, category: 'Pantry' }
    ]
  },
  {
    id: 'b2',
    name: 'Savory Masala Oats',
    mealType: 'breakfast',
    prepTime: 15,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Heat oil in a pan, add spices and sauté chopped tomatoes.',
      'Add oats and roast for 1 minute.',
      'Add peas, carrots, water, and salt. Bring to a boil.',
      'Simmer on medium heat for 5-6 minutes until oats are soft and thick.',
      'Garnish with fresh coriander.'
    ],
    ingredients: [
      { name: 'Oats', quantity: 50, unit: 'g', pricePerUnit: 0.005, category: 'Pantry' },
      { name: 'Tomatoes', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.20, category: 'Produce' },
      { name: 'Peas', quantity: 30, unit: 'g', pricePerUnit: 0.004, category: 'Produce' },
      { name: 'Carrots', quantity: 30, unit: 'g', pricePerUnit: 0.003, category: 'Produce' },
      { name: 'Turmeric & Spices', quantity: 1, unit: 'tsp', pricePerUnit: 0.05, category: 'Pantry' },
      { name: 'Cooking Oil', quantity: 5, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' }
    ]
  },
  {
    id: 'b3',
    name: 'Classic Fluffy Scrambled Eggs',
    mealType: 'breakfast',
    prepTime: 15,
    diets: ['non-veg'],
    instructions: [
      'Whisk eggs in a bowl with a splash of milk, salt, and pepper.',
      'Melt butter in a non-stick skillet over medium-low heat.',
      'Pour in eggs and let them sit slightly, then gently push them across the pan with a spatula.',
      'Remove from heat when still slightly wet, serve with toasted bread.'
    ],
    ingredients: [
      { name: 'Egg', quantity: 2, unit: 'pcs', pricePerUnit: 0.20, category: 'Protein' },
      { name: 'Butter', quantity: 10, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Milk', quantity: 20, unit: 'ml', pricePerUnit: 0.003, category: 'Dairy' },
      { name: 'Bread', quantity: 2, unit: 'slices', pricePerUnit: 0.15, category: 'Bakery' }
    ]
  },
  {
    id: 'b4',
    name: 'Greek Yogurt & Berry Parfait',
    mealType: 'breakfast',
    prepTime: 15,
    diets: ['veg', 'non-veg'],
    instructions: [
      'Spoon half of the Greek yogurt into the bottom of a glass or bowl.',
      'Add a layer of mixed berries, then a layer of granola.',
      'Repeat the layers with the remaining yogurt, berries, and granola.',
      'Drizzle with honey before serving.'
    ],
    ingredients: [
      { name: 'Greek Yogurt', quantity: 150, unit: 'g', pricePerUnit: 0.008, category: 'Dairy' },
      { name: 'Mixed Berries', quantity: 50, unit: 'g', pricePerUnit: 0.016, category: 'Produce' },
      { name: 'Granola', quantity: 30, unit: 'g', pricePerUnit: 0.012, category: 'Pantry' },
      { name: 'Honey', quantity: 10, unit: 'ml', pricePerUnit: 0.02, category: 'Pantry' }
    ]
  },
  {
    id: 'b5',
    name: 'Vegan Protein Smoothie Bowl',
    mealType: 'breakfast',
    prepTime: 15,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Add banana slices, oats, peanut butter, chia seeds, and soy milk to a blender.',
      'Blend on high speed until completely smooth and thick.',
      'Pour into a bowl and top with extra chia seeds, banana slices, or oats.'
    ],
    ingredients: [
      { name: 'Banana', quantity: 1.5, unit: 'pcs', pricePerUnit: 0.15, category: 'Produce' },
      { name: 'Oats', quantity: 30, unit: 'g', pricePerUnit: 0.005, category: 'Pantry' },
      { name: 'Peanut Butter', quantity: 20, unit: 'g', pricePerUnit: 0.015, category: 'Pantry' },
      { name: 'Chia Seeds', quantity: 10, unit: 'g', pricePerUnit: 0.02, category: 'Pantry' },
      { name: 'Soy Milk', quantity: 200, unit: 'ml', pricePerUnit: 0.004, category: 'Dairy' } // Soy milk is listed under Dairy for simplicity of group
    ]
  },
  {
    id: 'b6',
    name: 'Savory Besan Chilla (Chickpea Crepes)',
    mealType: 'breakfast',
    prepTime: 30,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'In a bowl, mix chickpea flour, turmeric, salt, chopped tomatoes, and water to make a smooth batter.',
      'Heat a non-stick flat pan (tawa) and lightly grease with oil.',
      'Pour a ladle of batter and spread it in a circular motion.',
      'Drizzle oil around the edges and cook on medium heat until golden brown.',
      'Flip and cook the other side for 1-2 minutes. Serve hot.'
    ],
    ingredients: [
      { name: 'Chickpea Flour (Besan)', quantity: 75, unit: 'g', pricePerUnit: 0.004, category: 'Pantry' },
      { name: 'Tomatoes', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.20, category: 'Produce' },
      { name: 'Cooking Oil', quantity: 10, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' },
      { name: 'Turmeric & Spices', quantity: 1, unit: 'tsp', pricePerUnit: 0.05, category: 'Pantry' }
    ]
  },
  {
    id: 'b7',
    name: 'Classic Pancakes with Maple Syrup',
    mealType: 'breakfast',
    prepTime: 30,
    diets: ['veg', 'non-veg'],
    instructions: [
      'Sift flour, sugar, baking powder, and salt into a bowl. Whisk in milk and melted butter.',
      'Heat a lightly oiled griddle or frying pan over medium-high heat.',
      'Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.',
      'Brown on both sides and serve hot with butter and maple syrup.'
    ],
    ingredients: [
      { name: 'Flour', quantity: 70, unit: 'g', pricePerUnit: 0.002, category: 'Pantry' },
      { name: 'Milk', quantity: 100, unit: 'ml', pricePerUnit: 0.003, category: 'Dairy' },
      { name: 'Butter', quantity: 20, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Sugar', quantity: 15, unit: 'g', pricePerUnit: 0.002, category: 'Pantry' },
      { name: 'Maple Syrup', quantity: 20, unit: 'ml', pricePerUnit: 0.025, category: 'Pantry' }
    ]
  },

  // --- LUNCHES ---
  {
    id: 'l1',
    name: 'Mediterranean Chickpea Salad',
    mealType: 'lunch',
    prepTime: 15,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Rinse and drain canned chickpeas.',
      'In a large bowl, combine chickpeas, diced cucumber, and diced tomatoes.',
      'Drizzle with olive oil and fresh lemon juice.',
      'Season with salt, black pepper, and dried oregano. Toss well to combine.'
    ],
    ingredients: [
      { name: 'Chickpeas', quantity: 150, unit: 'g', pricePerUnit: 0.004, category: 'Protein' },
      { name: 'Cucumber', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Tomatoes', quantity: 1, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Olive Oil', quantity: 15, unit: 'ml', pricePerUnit: 0.015, category: 'Pantry' },
      { name: 'Lemon', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.30, category: 'Produce' }
    ]
  },
  {
    id: 'l2',
    name: 'Quick Caprese Panini',
    mealType: 'lunch',
    prepTime: 15,
    diets: ['veg', 'non-veg'],
    instructions: [
      'Slice bread loaf in half horizontally.',
      'Spread pesto sauce on one side of the bread.',
      'Layer fresh mozzarella slices and sliced tomatoes over the pesto.',
      'Close sandwich and press in a panini maker or griddle until bread is toasted and cheese melts.'
    ],
    ingredients: [
      { name: 'Bread', quantity: 1, unit: 'pcs', pricePerUnit: 0.80, category: 'Bakery' },
      { name: 'Mozzarella', quantity: 80, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Tomatoes', quantity: 1, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Pesto', quantity: 20, unit: 'g', pricePerUnit: 0.025, category: 'Pantry' },
      { name: 'Olive Oil', quantity: 5, unit: 'ml', pricePerUnit: 0.015, category: 'Pantry' }
    ]
  },
  {
    id: 'l3',
    name: 'Tofu & Vegetable Stir-Fry Noodles',
    mealType: 'lunch',
    prepTime: 30,
    diets: ['veg', 'vegan', 'non-veg'],
    instructions: [
      'Boil noodles according to package instructions; drain and set aside.',
      'Heat sesame oil in a wok. Add minced garlic, then cubed tofu and fry until golden.',
      'Add broccoli and sliced bell peppers. Stir-fry for 3-4 minutes.',
      'Toss in noodles, soy sauce, and a pinch of sugar. Toss everything on high heat for 2 minutes.'
    ],
    ingredients: [
      { name: 'Noodles', quantity: 100, unit: 'g', pricePerUnit: 0.003, category: 'Pantry' },
      { name: 'Tofu', quantity: 100, unit: 'g', pricePerUnit: 0.008, category: 'Protein' },
      { name: 'Broccoli', quantity: 60, unit: 'g', pricePerUnit: 0.005, category: 'Produce' },
      { name: 'Bell Peppers', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.50, category: 'Produce' },
      { name: 'Garlic', quantity: 2, unit: 'cloves', pricePerUnit: 0.10, category: 'Produce' },
      { name: 'Soy Sauce', quantity: 15, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' },
      { name: 'Sesame Oil', quantity: 10, unit: 'ml', pricePerUnit: 0.02, category: 'Pantry' }
    ]
  },
  {
    id: 'l4',
    name: 'Jain Tomato Bell Pepper Penne',
    mealType: 'lunch',
    prepTime: 30,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Cook pasta in salted boiling water until al dente; drain.',
      'In a saucepan, heat olive oil and cook chopped bell peppers and tomatoes.',
      'Stir in tomato paste, oregano, chili flakes, and salt. Simmer for 5 minutes.',
      'Mix in cooked pasta and fresh basil. Serve hot.'
    ],
    ingredients: [
      { name: 'Pasta', quantity: 80, unit: 'g', pricePerUnit: 0.003, category: 'Pantry' },
      { name: 'Tomatoes', quantity: 1.5, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Bell Peppers', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.50, category: 'Produce' },
      { name: 'Olive Oil', quantity: 15, unit: 'ml', pricePerUnit: 0.015, category: 'Pantry' },
      { name: 'Spices & Herbs', quantity: 1, unit: 'tsp', pricePerUnit: 0.05, category: 'Pantry' }
    ]
  },
  {
    id: 'l5',
    name: 'Paneer Butter Masala with Roti',
    mealType: 'lunch',
    prepTime: 60,
    diets: ['veg', 'non-veg'],
    instructions: [
      'Blend tomatoes and cashews into a smooth paste.',
      'Heat butter in a pan, add the tomato puree and cook until oil separates.',
      'Add spices (garam masala, chili powder, turmeric) and fresh cream.',
      'Add paneer cubes and simmer for 5 minutes.',
      'Serve with hot rotis prepared from whole wheat flour.'
    ],
    ingredients: [
      { name: 'Paneer', quantity: 120, unit: 'g', pricePerUnit: 0.01, category: 'Dairy' },
      { name: 'Butter', quantity: 15, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Cream', quantity: 20, unit: 'ml', pricePerUnit: 0.01, category: 'Dairy' },
      { name: 'Tomatoes', quantity: 1.5, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Cashews', quantity: 15, unit: 'g', pricePerUnit: 0.02, category: 'Pantry' },
      { name: 'Garam Masala', quantity: 1, unit: 'tsp', pricePerUnit: 0.05, category: 'Pantry' },
      { name: 'Whole Wheat Flour', quantity: 80, unit: 'g', pricePerUnit: 0.002, category: 'Pantry' }
    ]
  },
  {
    id: 'l6',
    name: 'Creamy Chicken Alfredo Fettuccine',
    mealType: 'lunch',
    prepTime: 60,
    diets: ['non-veg'],
    instructions: [
      'Boil fettuccine pasta in salted water.',
      'Sauté seasoned chicken breast pieces in butter until cooked through; set aside.',
      'In the same pan, add garlic, heavy cream, and butter. Bring to a simmer.',
      'Stir in grated parmesan cheese until melted and smooth.',
      'Toss pasta and chicken in the alfredo sauce. Garnish with parsley.'
    ],
    ingredients: [
      { name: 'Pasta', quantity: 90, unit: 'g', pricePerUnit: 0.003, category: 'Pantry' },
      { name: 'Chicken Breast', quantity: 120, unit: 'g', pricePerUnit: 0.012, category: 'Protein' },
      { name: 'Heavy Cream', quantity: 60, unit: 'ml', pricePerUnit: 0.01, category: 'Dairy' },
      { name: 'Parmesan Cheese', quantity: 25, unit: 'g', pricePerUnit: 0.025, category: 'Dairy' },
      { name: 'Butter', quantity: 15, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Garlic', quantity: 2, unit: 'cloves', pricePerUnit: 0.10, category: 'Produce' }
    ]
  },
  {
    id: 'l7',
    name: 'Dal Tadka with Basmati Rice',
    mealType: 'lunch',
    prepTime: 60,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Pressure cook yellow lentils with turmeric and salt.',
      'Cook basmati rice in water until fluffy.',
      'For tadka, heat ghee or oil in a pan, add cumin seeds and chopped tomatoes (Jain style - skip onion/garlic).',
      'Pour the tempering over the lentils and simmer for 2 minutes. Serve hot with rice.'
    ],
    ingredients: [
      { name: 'Yellow Lentils', quantity: 80, unit: 'g', pricePerUnit: 0.003, category: 'Pantry' },
      { name: 'Basmati Rice', quantity: 80, unit: 'g', pricePerUnit: 0.004, category: 'Pantry' },
      { name: 'Tomatoes', quantity: 1, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Cooking Oil', quantity: 15, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' },
      { name: 'Cumin & Spices', quantity: 1, unit: 'tsp', pricePerUnit: 0.05, category: 'Pantry' }
    ]
  },

  // --- DINNERS ---
  {
    id: 'd1',
    name: 'Quick Egg Fried Rice',
    mealType: 'dinner',
    prepTime: 15,
    diets: ['non-veg'],
    instructions: [
      'Heat oil in a wok on high heat.',
      'Scramble eggs directly in the pan until mostly cooked.',
      'Add cold cooked rice, peas, and green onions. Toss well.',
      'Drizzle with soy sauce and sesame oil. Stir-fry for 2-3 minutes.'
    ],
    ingredients: [
      { name: 'Rice', quantity: 100, unit: 'g', pricePerUnit: 0.004, category: 'Pantry' },
      { name: 'Egg', quantity: 2, unit: 'pcs', pricePerUnit: 0.20, category: 'Protein' },
      { name: 'Peas', quantity: 40, unit: 'g', pricePerUnit: 0.004, category: 'Produce' },
      { name: 'Soy Sauce', quantity: 15, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' },
      { name: 'Sesame Oil', quantity: 10, unit: 'ml', pricePerUnit: 0.02, category: 'Pantry' }
    ]
  },
  {
    id: 'd2',
    name: 'Sesame Tofu & Broccoli Stir-Fry',
    mealType: 'dinner',
    prepTime: 30,
    diets: ['veg', 'vegan', 'non-veg'],
    instructions: [
      'Press tofu to remove water, then cut into cubes.',
      'Pan-fry tofu in sesame oil until golden brown on all sides; remove.',
      'In the same pan, stir-fry broccoli and snap peas with minced garlic for 3 minutes.',
      'Return tofu, add soy sauce, maple syrup (for sweetness), and cook for 1 minute.',
      'Garnish with sesame seeds.'
    ],
    ingredients: [
      { name: 'Tofu', quantity: 120, unit: 'g', pricePerUnit: 0.008, category: 'Protein' },
      { name: 'Broccoli', quantity: 80, unit: 'g', pricePerUnit: 0.005, category: 'Produce' },
      { name: 'Sesame Oil', quantity: 15, unit: 'ml', pricePerUnit: 0.02, category: 'Pantry' },
      { name: 'Soy Sauce', quantity: 15, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' },
      { name: 'Garlic', quantity: 2, unit: 'cloves', pricePerUnit: 0.10, category: 'Produce' },
      { name: 'Sesame Seeds', quantity: 5, unit: 'g', pricePerUnit: 0.03, category: 'Pantry' }
    ]
  },
  {
    id: 'd3',
    name: 'Nourishing Jain Lentil Soup',
    mealType: 'dinner',
    prepTime: 30,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Rinse red lentils thoroughly.',
      'In a pot, heat olive oil and cook chopped tomatoes and spices (cumin, turmeric).',
      'Add lentils and water. Bring to a boil, then reduce heat and simmer for 20 minutes.',
      'Stir in fresh spinach and cook until wilted. Season with salt.'
    ],
    ingredients: [
      { name: 'Yellow Lentils', quantity: 60, unit: 'g', pricePerUnit: 0.003, category: 'Pantry' },
      { name: 'Tomatoes', quantity: 1, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Spinach', quantity: 40, unit: 'g', pricePerUnit: 0.008, category: 'Produce' },
      { name: 'Olive Oil', quantity: 10, unit: 'ml', pricePerUnit: 0.015, category: 'Pantry' },
      { name: 'Cumin & Spices', quantity: 1, unit: 'tsp', pricePerUnit: 0.05, category: 'Pantry' }
    ]
  },
  {
    id: 'd4',
    name: 'Creamy Tomato Soup with Grilled Cheese',
    mealType: 'dinner',
    prepTime: 30,
    diets: ['veg', 'non-veg'],
    instructions: [
      'Sauté tomatoes in a pot with butter. Blend until smooth and stir in heavy cream; simmer.',
      'Butter two slices of bread, place cheese in between, and cook in a skillet until bread is golden and cheese is melted.',
      'Serve grilled cheese hot alongside the warm tomato soup.'
    ],
    ingredients: [
      { name: 'Tomatoes', quantity: 2, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Bread', quantity: 2, unit: 'slices', pricePerUnit: 0.15, category: 'Bakery' },
      { name: 'Cheddar Cheese', quantity: 50, unit: 'g', pricePerUnit: 0.018, category: 'Dairy' },
      { name: 'Butter', quantity: 20, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Cream', quantity: 25, unit: 'ml', pricePerUnit: 0.01, category: 'Dairy' }
    ]
  },
  {
    id: 'd5',
    name: 'Chicken & Veggie Stir-Fry',
    mealType: 'dinner',
    prepTime: 30,
    diets: ['non-veg'],
    instructions: [
      'Slice chicken breast into thin strips.',
      'Sauté chicken and minced garlic in oil until browned and cooked.',
      'Add broccoli florets and sliced bell peppers; stir-fry for 3-4 minutes.',
      'Stir in soy sauce and sesame oil. Cook for 1 more minute and serve hot.'
    ],
    ingredients: [
      { name: 'Chicken Breast', quantity: 120, unit: 'g', pricePerUnit: 0.012, category: 'Protein' },
      { name: 'Broccoli', quantity: 80, unit: 'g', pricePerUnit: 0.005, category: 'Produce' },
      { name: 'Bell Peppers', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.50, category: 'Produce' },
      { name: 'Garlic', quantity: 2, unit: 'cloves', pricePerUnit: 0.10, category: 'Produce' },
      { name: 'Cooking Oil', quantity: 10, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' },
      { name: 'Soy Sauce', quantity: 15, unit: 'ml', pricePerUnit: 0.01, category: 'Pantry' }
    ]
  },
  {
    id: 'd6',
    name: 'Paneer Tikka Platter',
    mealType: 'dinner',
    prepTime: 60,
    diets: ['veg', 'non-veg'],
    instructions: [
      'In a bowl, mix Greek yogurt, mustard oil, lemon juice, and tikka spices.',
      'Toss cubed paneer, bell peppers, and tomatoes in the marinade. Let sit for 15 minutes.',
      'Thread onto skewers or place on a baking sheet.',
      'Bake or grill at 200°C (400°F) for 15-20 minutes until edges are charred.'
    ],
    ingredients: [
      { name: 'Paneer', quantity: 150, unit: 'g', pricePerUnit: 0.01, category: 'Dairy' },
      { name: 'Greek Yogurt', quantity: 50, unit: 'g', pricePerUnit: 0.008, category: 'Dairy' },
      { name: 'Bell Peppers', quantity: 0.5, unit: 'pcs', pricePerUnit: 0.50, category: 'Produce' },
      { name: 'Tomatoes', quantity: 1, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Tikka Spices & Oil', quantity: 1, unit: 'tbsp', pricePerUnit: 0.10, category: 'Pantry' }
    ]
  },
  {
    id: 'd7',
    name: 'Chickpea & Spinach Coconut Curry',
    mealType: 'dinner',
    prepTime: 60,
    diets: ['veg', 'vegan', 'jain', 'non-veg'],
    instructions: [
      'Heat oil in a pot and add spices. Sauté tomatoes until soft.',
      'Add canned chickpeas and coconut milk. Bring to a simmer.',
      'Simmer for 15 minutes to let flavors meld.',
      'Stir in fresh spinach until wilted. Serve hot with boiled basmati rice.'
    ],
    ingredients: [
      { name: 'Chickpeas', quantity: 120, unit: 'g', pricePerUnit: 0.004, category: 'Protein' },
      { name: 'Spinach', quantity: 50, unit: 'g', pricePerUnit: 0.008, category: 'Produce' },
      { name: 'Coconut Milk', quantity: 100, unit: 'ml', pricePerUnit: 0.006, category: 'Dairy' }, // Listed under Dairy for simplicity
      { name: 'Tomatoes', quantity: 1, unit: 'pcs', pricePerUnit: 0.40, category: 'Produce' },
      { name: 'Basmati Rice', quantity: 80, unit: 'g', pricePerUnit: 0.004, category: 'Pantry' },
      { name: 'Cooking Oil & Spices', quantity: 1, unit: 'tbsp', pricePerUnit: 0.08, category: 'Pantry' }
    ]
  },
  {
    id: 'd8',
    name: 'Pan-Seared Salmon with Garlic Asparagus',
    mealType: 'dinner',
    prepTime: 60,
    diets: ['non-veg'],
    instructions: [
      'Season salmon fillet with salt, pepper, and lemon juice.',
      'Heat olive oil and butter in a pan. Place salmon skin-side down and sear for 4-5 minutes, then flip.',
      'Add asparagus spears and minced garlic to the same pan. Cook until tender-crisp.',
      'Serve salmon hot with the asparagus and a squeeze of fresh lemon.'
    ],
    ingredients: [
      { name: 'Salmon Fillet', quantity: 150, unit: 'g', pricePerUnit: 0.03, category: 'Protein' },
      { name: 'Asparagus', quantity: 80, unit: 'g', pricePerUnit: 0.015, category: 'Produce' },
      { name: 'Garlic', quantity: 2, unit: 'cloves', pricePerUnit: 0.10, category: 'Produce' },
      { name: 'Butter', quantity: 15, unit: 'g', pricePerUnit: 0.015, category: 'Dairy' },
      { name: 'Olive Oil & Lemon', quantity: 1, unit: 'tbsp', pricePerUnit: 0.15, category: 'Pantry' }
    ]
  }
];

// Export to window object for browser access
window.PlannerDb = {
  CURRENCIES,
  SUBSTITUTIONS,
  RECIPES
};
