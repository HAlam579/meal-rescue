import { supabase } from "../config/supabase.js";

// GET all recipes
export const getAllRecipes = async (req, res) => {
  try {
    let query = supabase
      .from("recipes")
      .select("*")
      .order("id", { ascending: false });

    // 1. Filter by dietary tag
    if (req.query.dietary) {
      query = query.contains("dietary_tags", [req.query.dietary]);
    }

    // 2. Filter by cuisine
    if (req.query.cuisine) {
      query = query.ilike("cuisine", `%${req.query.cuisine}%`);
    }

    // 3. Filter by time
    if (req.query.maxTime) {
      query = query.lte("time_minutes", parseInt(req.query.maxTime));
    }

    const { data, error } = await query;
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
    if (
      !req.body.name ||
      typeof req.body.name !== "string" ||
      !req.body.name.trim() ||
      !Array.isArray(req.body.ingredients) ||
      req.body.ingredients.length === 0
    ) {
      return res.status(400).json({
        error: "Recipe name and at least one ingredient are required",
      });
    }

    const user_id = req.user.id; // User ID from token

    // Add to recipe data
    const recipeData = {
      ...req.body,
      created_by: user_id,
    };

    const { data, error } = await req.supabase
      .from("recipes")
      .insert([recipeData])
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
      return res.status(400).json({ error: "Please provide ingredients" });
    }

    // Convert comma-separated string to array
    const ingredientArray = ingredients
      .split(",")
      .map((item) => item.trim().toLowerCase());

    // Fetch all recipes
    const { data: recipes, error } = await supabase.from("recipes").select("*");
    if (error) throw error;

    // Filter recipes that contain at least one of the user's ingredients
    const matchedRecipes = recipes.filter((recipe) => {
      return recipe.ingredients.some((recipeIngredient) => {
        const lowerRecipeIng = recipeIngredient.toLowerCase();

        // Check if any of the user's ingredients are included in the recipe ingredient
        return ingredientArray.some((userIng) =>
          lowerRecipeIng.includes(userIng),
        );
      });
    });

    // Sort by most matches (so recipes using more of their ingredients appear first)
    const sortedRecipes = matchedRecipes.sort((a, b) => {
      const aMatches = a.ingredients.filter((ing) =>
        ingredientArray.some((userIng) => ing.toLowerCase().includes(userIng)),
      ).length;
      const bMatches = b.ingredients.filter((ing) =>
        ingredientArray.some((userIng) => ing.toLowerCase().includes(userIng)),
      ).length;

      return bMatches - aMatches;
    });

    res.json(sortedRecipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST Mock Social Media Importer
export const importSocialMediaRecipe = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "Please provide a link" });
    }

    // Simulate a 2-second delay to look like it's "scraping" the web
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Return a fake recipe (mocking a TikTok import)
    const mockRecipe = {
      name: "Viral TikTok Feta Pasta",
      ingredients: [
        "Feta Cheese",
        "Cherry Tomatoes",
        "Pasta",
        "Olive Oil",
        "Garlic",
      ],
      dietary_tags: ["vegetarian"],
      instructions:
        "1. Place block of feta and tomatoes in a baking dish. Drizzle with olive oil.\n2. Bake at 400F for 30 mins.\n3. Mash together and mix with cooked pasta.",
      cuisine: "Greek",
      time_minutes: 35,
      servings: 2,
      image_url:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
      created_by: req.user.id,
    };

    // Save to DB
    const { data, error } = await req.supabase
      .from("recipes")
      .insert([mockRecipe])
      .select();

    if (error) throw error;

    res.json({
      success: true,
      recipe: mockRecipe,
      message: "Recipe imported and saved successfully!",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
