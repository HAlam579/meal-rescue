import { supabase } from "../config/supabase.js";

// GET all recipes
export const getAllRecipes = async (req, res) => {
  try {
    const { data, error } = await supabase.from("recipes").select("*");
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET a single recipe by ID
export const getRecipeById = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .eq("id", req.params.id)
      .single();
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST a new recipe
export const createRecipe = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("recipes")
      .insert([req.body])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET recipes by ingredients (The Fridge-to-Recipe Algorithm)
export const getRecipesByIngredients = async (req, res) => {
  try {
    const { ingredients } = req.query;

    if (!ingredients) {
      return res
        .status(400)
        .json({ error: "Please provide ingredients to search for." });
    }

    // Convert comma-separated string to array
    const ingredientArray = ingredients.split(",").map((item) => item.trim());

    // Find recipes that have AT LEAST ONE of these ingredients
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .overlaps("ingredients", ingredientArray);

    if (error) throw error;

    // Sort by most matches (so recipes using more of their ingredients appear first)
    const sortedData = data.sort((a, b) => {
      const aMatches = a.ingredients.filter((ing) =>
        ingredientArray.includes(ing),
      ).length;
      const bMatches = b.ingredients.filter((ing) =>
        ingredientArray.includes(ing),
      ).length;
      return bMatches - aMatches;
    });

    res.json(sortedData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
