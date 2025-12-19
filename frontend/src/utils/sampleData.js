/**
 * Sample data for recipes and ingredients
 * Use this to populate the database with example data for testing
 */

export const sampleRecipes = [
  {
    recipeName: 'Chocolate Cake',
    sellingPrice: 0,
    totalCost: 0,
    profitPerOrder: 0,
    ordersPerMonth: 50
  },
  {
    recipeName: 'Pizza Margherita',
    sellingPrice: 0,
    totalCost: 0,
    profitPerOrder: 0,
    ordersPerMonth: 80
  },
  {
    recipeName: 'Chicken Adobo',
    sellingPrice: 0,
    totalCost: 0,
    profitPerOrder: 0,
    ordersPerMonth: 100
  },
  {
    recipeName: 'Beef Burger',
    sellingPrice: 0,
    totalCost: 0,
    profitPerOrder: 0,
    ordersPerMonth: 120
  },
  {
    recipeName: 'Caesar Salad',
    sellingPrice: 0,
    totalCost: 0,
    profitPerOrder: 0,
    ordersPerMonth: 60
  }
]

export const sampleIngredients = [
  // Chocolate Cake ingredients
  {
    recipeName: 'Chocolate Cake',
    ingredient: 'All-Purpose Flour',
    supplier: 'Local Grocery Store',
    packagePrice: 150.00,
    qtyPerPack: 1,
    shippingFee: 0,
    unit: 'kg',
    unitCost: 150.00
  },
  {
    recipeName: 'Chocolate Cake',
    ingredient: 'Cocoa Powder',
    supplier: 'Baking Supplies Co.',
    packagePrice: 250.00,
    qtyPerPack: 0.5,
    shippingFee: 50.00,
    unit: 'kg',
    unitCost: 600.00
  },
  {
    recipeName: 'Chocolate Cake',
    ingredient: 'Sugar',
    supplier: 'Local Grocery Store',
    packagePrice: 120.00,
    qtyPerPack: 1,
    shippingFee: 0,
    unit: 'kg',
    unitCost: 120.00
  },
  {
    recipeName: 'Chocolate Cake',
    ingredient: 'Eggs',
    supplier: 'Farm Fresh',
    packagePrice: 180.00,
    qtyPerPack: 30,
    shippingFee: 20.00,
    unit: 'pcs',
    unitCost: 6.67
  },
  {
    recipeName: 'Chocolate Cake',
    ingredient: 'Butter',
    supplier: 'Dairy Products Inc.',
    packagePrice: 350.00,
    qtyPerPack: 0.5,
    shippingFee: 30.00,
    unit: 'kg',
    unitCost: 760.00
  },
  {
    recipeName: 'Chocolate Cake',
    ingredient: 'Vanilla Extract',
    supplier: 'Baking Supplies Co.',
    packagePrice: 150.00,
    qtyPerPack: 0.25,
    shippingFee: 25.00,
    unit: 'L',
    unitCost: 700.00
  },

  // Pizza Margherita ingredients
  {
    recipeName: 'Pizza Margherita',
    ingredient: 'Pizza Dough',
    supplier: 'Bakery Supplies',
    packagePrice: 200.00,
    qtyPerPack: 2,
    shippingFee: 30.00,
    unit: 'kg',
    unitCost: 115.00
  },
  {
    recipeName: 'Pizza Margherita',
    ingredient: 'Tomato Sauce',
    supplier: 'Local Grocery Store',
    packagePrice: 180.00,
    qtyPerPack: 1,
    shippingFee: 0,
    unit: 'L',
    unitCost: 180.00
  },
  {
    recipeName: 'Pizza Margherita',
    ingredient: 'Mozzarella Cheese',
    supplier: 'Dairy Products Inc.',
    packagePrice: 450.00,
    qtyPerPack: 0.5,
    shippingFee: 40.00,
    unit: 'kg',
    unitCost: 980.00
  },
  {
    recipeName: 'Pizza Margherita',
    ingredient: 'Fresh Basil',
    supplier: 'Local Market',
    packagePrice: 80.00,
    qtyPerPack: 0.1,
    shippingFee: 10.00,
    unit: 'kg',
    unitCost: 900.00
  },
  {
    recipeName: 'Pizza Margherita',
    ingredient: 'Olive Oil',
    supplier: 'Local Grocery Store',
    packagePrice: 320.00,
    qtyPerPack: 0.5,
    shippingFee: 0,
    unit: 'L',
    unitCost: 640.00
  },

  // Chicken Adobo ingredients
  {
    recipeName: 'Chicken Adobo',
    ingredient: 'Chicken Thighs',
    supplier: 'Fresh Meat Market',
    packagePrice: 280.00,
    qtyPerPack: 1,
    shippingFee: 50.00,
    unit: 'kg',
    unitCost: 330.00
  },
  {
    recipeName: 'Chicken Adobo',
    ingredient: 'Soy Sauce',
    supplier: 'Local Grocery Store',
    packagePrice: 95.00,
    qtyPerPack: 0.5,
    shippingFee: 0,
    unit: 'L',
    unitCost: 190.00
  },
  {
    recipeName: 'Chicken Adobo',
    ingredient: 'Vinegar',
    supplier: 'Local Grocery Store',
    packagePrice: 65.00,
    qtyPerPack: 0.5,
    shippingFee: 0,
    unit: 'L',
    unitCost: 130.00
  },
  {
    recipeName: 'Chicken Adobo',
    ingredient: 'Garlic',
    supplier: 'Local Market',
    packagePrice: 120.00,
    qtyPerPack: 0.5,
    shippingFee: 15.00,
    unit: 'kg',
    unitCost: 270.00
  },
  {
    recipeName: 'Chicken Adobo',
    ingredient: 'Bay Leaves',
    supplier: 'Spice Shop',
    packagePrice: 50.00,
    qtyPerPack: 0.05,
    shippingFee: 20.00,
    unit: 'kg',
    unitCost: 1400.00
  },
  {
    recipeName: 'Chicken Adobo',
    ingredient: 'Black Peppercorns',
    supplier: 'Spice Shop',
    packagePrice: 180.00,
    qtyPerPack: 0.1,
    shippingFee: 20.00,
    unit: 'kg',
    unitCost: 2000.00
  },

  // Beef Burger ingredients
  {
    recipeName: 'Beef Burger',
    ingredient: 'Ground Beef',
    supplier: 'Fresh Meat Market',
    packagePrice: 350.00,
    qtyPerPack: 1,
    shippingFee: 50.00,
    unit: 'kg',
    unitCost: 400.00
  },
  {
    recipeName: 'Beef Burger',
    ingredient: 'Burger Buns',
    supplier: 'Bakery Supplies',
    packagePrice: 120.00,
    qtyPerPack: 12,
    shippingFee: 20.00,
    unit: 'pcs',
    unitCost: 11.67
  },
  {
    recipeName: 'Beef Burger',
    ingredient: 'Lettuce',
    supplier: 'Local Market',
    packagePrice: 80.00,
    qtyPerPack: 0.5,
    shippingFee: 15.00,
    unit: 'kg',
    unitCost: 190.00
  },
  {
    recipeName: 'Beef Burger',
    ingredient: 'Tomato',
    supplier: 'Local Market',
    packagePrice: 150.00,
    qtyPerPack: 1,
    shippingFee: 20.00,
    unit: 'kg',
    unitCost: 170.00
  },
  {
    recipeName: 'Beef Burger',
    ingredient: 'Onion',
    supplier: 'Local Market',
    packagePrice: 90.00,
    qtyPerPack: 1,
    shippingFee: 10.00,
    unit: 'kg',
    unitCost: 100.00
  },
  {
    recipeName: 'Beef Burger',
    ingredient: 'Cheese Slices',
    supplier: 'Dairy Products Inc.',
    packagePrice: 180.00,
    qtyPerPack: 20,
    shippingFee: 25.00,
    unit: 'pcs',
    unitCost: 10.25
  },

  // Caesar Salad ingredients
  {
    recipeName: 'Caesar Salad',
    ingredient: 'Romaine Lettuce',
    supplier: 'Local Market',
    packagePrice: 120.00,
    qtyPerPack: 1,
    shippingFee: 20.00,
    unit: 'kg',
    unitCost: 140.00
  },
  {
    recipeName: 'Caesar Salad',
    ingredient: 'Caesar Dressing',
    supplier: 'Local Grocery Store',
    packagePrice: 250.00,
    qtyPerPack: 0.5,
    shippingFee: 0,
    unit: 'L',
    unitCost: 500.00
  },
  {
    recipeName: 'Caesar Salad',
    ingredient: 'Parmesan Cheese',
    supplier: 'Dairy Products Inc.',
    packagePrice: 450.00,
    qtyPerPack: 0.25,
    shippingFee: 40.00,
    unit: 'kg',
    unitCost: 1960.00
  },
  {
    recipeName: 'Caesar Salad',
    ingredient: 'Croutons',
    supplier: 'Bakery Supplies',
    packagePrice: 150.00,
    qtyPerPack: 0.5,
    shippingFee: 25.00,
    unit: 'kg',
    unitCost: 350.00
  },
  {
    recipeName: 'Caesar Salad',
    ingredient: 'Anchovies',
    supplier: 'Seafood Market',
    packagePrice: 200.00,
    qtyPerPack: 0.1,
    shippingFee: 30.00,
    unit: 'kg',
    unitCost: 2300.00
  }
]

/**
 * Insert sample recipes into Firestore
 */
export const insertSampleRecipes = async (createRecipe) => {
  const results = []
  for (const recipe of sampleRecipes) {
    try {
      const result = await createRecipe(recipe)
      results.push({ success: true, recipe: recipe.recipeName, id: result.id })
    } catch (error) {
      results.push({ success: false, recipe: recipe.recipeName, error: error.message })
    }
  }
  return results
}

/**
 * Insert sample ingredients into Firestore
 */
export const insertSampleIngredients = async (createIngredient) => {
  const results = []
  for (const ingredient of sampleIngredients) {
    try {
      const result = await createIngredient(ingredient)
      results.push({ success: true, ingredient: ingredient.ingredient, id: result.id })
    } catch (error) {
      results.push({ success: false, ingredient: ingredient.ingredient, error: error.message })
    }
  }
  return results
}

/**
 * Insert all sample data (recipes and ingredients)
 */
export const insertAllSampleData = async (createRecipe, createIngredient) => {
  const recipeResults = await insertSampleRecipes(createRecipe)
  const ingredientResults = await insertSampleIngredients(createIngredient)
  
  return {
    recipes: recipeResults,
    ingredients: ingredientResults,
    summary: {
      recipesAdded: recipeResults.filter(r => r.success).length,
      recipesFailed: recipeResults.filter(r => !r.success).length,
      ingredientsAdded: ingredientResults.filter(i => i.success).length,
      ingredientsFailed: ingredientResults.filter(i => !i.success).length
    }
  }
}

