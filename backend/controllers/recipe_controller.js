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

// Alternative ingredient names to a common name
const INGREDIENT_ALIASES = {
  aubergine: "eggplant",
  courgette: "zucchini",
  yoghurt: "yogurt",
  "spring onion": "green onion",
};

// Normalise ingredient names for matching
const normaliseIngredient = (ingredient) => {
  let cleaned = ingredient.toLowerCase().trim();

  // Handle alternative names
  cleaned = INGREDIENT_ALIASES[cleaned] || cleaned;

  // Handle common plural endings
  if (cleaned.endsWith("ies")) {
    cleaned = cleaned.slice(0, -3) + "y";
  } else if (cleaned.endsWith("oes")) {
    cleaned = cleaned.slice(0, -2);
  } else if (cleaned.endsWith("s") && !cleaned.endsWith("ss")) {
    cleaned = cleaned.slice(0, -1);
  }

  return cleaned
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

// GET recipes by ingredients (The Fridge-to-Recipe Algorithm)
export const getRecipesByIngredients = async (req, res) => {
  try {
    const { ingredients } = req.query;

    if (!ingredients) {
      return res.status(400).json({ error: "Please provide ingredients" });
    }

    // Convert comma-separated string to array
    const ingredientArray = [
      ...new Set(
        ingredients
          .split(",")
          .map((item) => item.trim().toLowerCase())
          .filter((item) => item.length > 0),
      ),
    ];

    if (ingredientArray.length === 0) {
      return res
        .status(400)
        .json({ error: "Please provide valid ingredients" });
    }

    // Fetch all recipes
    const { data: recipes, error } = await supabase.from("recipes").select("*");
    if (error) throw error;

    // Filter recipes containing at least one selected ingredient
    const matchedRecipes = recipes
      .map((recipe) => {
        const recipeIngredients = recipe.ingredients.map(normaliseIngredient);

        const matchedIngredients = ingredientArray.filter((userIngredient) => {
            const normalisedUserIngredient =
              normaliseIngredient(userIngredient);

            return recipeIngredients.some((recipeIngredient) =>
              (` ${recipeIngredient} `).includes(
                ` ${normalisedUserIngredient} `,
              ),
            );
          },
        );

        const matchCount = matchedIngredients.length;

        return {
          ...recipe,
          matchCount,
          matchedIngredients,
          totalSelectedIngredients: ingredientArray.length,
        };
      })

      // Exclude recipes with no matching ingredients
      .filter((recipe) => recipe.matchCount > 0);

    // Sort by most matches (so recipes using more of their ingredients appear first)
    const sortedRecipes = matchedRecipes.sort(
      (a, b) => b.matchCount - a.matchCount,
    );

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
