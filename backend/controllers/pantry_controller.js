import { supabase } from "../config/supabase.js";

export const addPantryItem = async (req, res) => {
  try {
    const { ingredient_name, expiry_date } = req.body;

    if (
      !ingredient_name ||
      typeof ingredient_name !== "string" ||
      !ingredient_name.trim()
    ) {
      return res.status(400).json({
        error: "Ingredient name is required",
      });
    }

    const user_id = req.user.id; // User ID from token

    const { data, error } = await req.supabase
      .from("pantry")
      .insert([
        {
          ingredient_name: ingredient_name,
          expiry_date: expiry_date || null,
          user_id,
        },
      ])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all pantry items for the authenticated user
export const getPantryItems = async (req, res) => {
  try {
    const user_id = req.user.id;

    const { data, error } = await req.supabase
      .from("pantry")
      .select("*")
      .eq("user_id", user_id)
      .order("expiry_date", { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// "Eat Me First" Expiration Reminder Logic
export const getEatMeFirstRecipes = async (req, res) => {
  try {
    const user_id = req.user.id;

    // Calculate the date 3 days from today
    const today = new Date();
    const threeDaysFromNow = new Date(today);
    threeDaysFromNow.setDate(today.getDate() + 3);

    // Format as YYYY-MM-DD
    const targetDate = threeDaysFromNow.toISOString().split("T")[0];

    // Only get pantry items for this user
    const { data: expiringItems, error: pantryError } = await req.supabase
      .from("pantry")
      .select("ingredient_name, expiry_date")
      .eq("user_id", user_id)
      .lte("expiry_date", targetDate); // Less than or equal to 3 days from now

    if (pantryError) throw pantryError;

    if (expiringItems.length === 0) {
      return res.json({
        message: "No items expiring soon! Your fridge is safe.",
        expiring_items: [],
        recipes: [],
      });
    }

    // Extract the names of the expiring items
    const expiringIngredients = expiringItems.map(
      (item) => item.ingredient_name,
    );

    // Find recipes that use these expiring ingredients
    const { data: recipes, error: recipeError } = await supabase
      .from("recipes")
      .select("*")
      .overlaps("ingredients", expiringIngredients);

    if (recipeError) throw recipeError;

    // Sort recipes by most matches
    const sortedRecipes = recipes.sort((a, b) => {
      const aMatches = a.ingredients.filter((ing) =>
        expiringIngredients.includes(ing),
      ).length;
      const bMatches = b.ingredients.filter((ing) =>
        expiringIngredients.includes(ing),
      ).length;
      return bMatches - aMatches;
    });

    res.json({
      message: `Reminder: You have ${expiringItems.length} items expiring soon!`,
      expiring_items: expiringItems,
      recipes: sortedRecipes,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePantryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const { error } = await req.supabase
      .from("pantry")
      .delete()
      .eq("id", id)
      .eq("user_id", user_id);

    if (error) throw error;
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePantryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { ingredient_name, expiry_date } = req.body;
    const user_id = req.user.id;

    if (typeof ingredient_name !== "string" || !ingredient_name.trim()) {
      return res.status(400).json({
        error: "Ingredient name is required",
      });
    }

    if (
      expiry_date !== null &&
      expiry_date !== undefined &&
      (typeof expiry_date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(expiry_date))
    ) {
      return res.status(400).json({
        error: "Please provide a valid expiry date",
      });
    }

    const { data, error } = await req.supabase
      .from("pantry")
      .update({
        ingredient_name: ingredient_name.trim(),
        expiry_date: expiry_date || null,
      })
      .eq("id", id)
      .eq("user_id", user_id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        error: "Pantry item not found",
      });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
