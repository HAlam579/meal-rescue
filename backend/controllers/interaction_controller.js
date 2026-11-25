import { supabase } from "../config/supabase.js";

// Favourites
export const toggleFavourite = async (req, res) => {
  try {
    const { recipe_id } = req.body;
    const user_id = req.user.id; // User ID from token

    const { data: existing, error: findError } = await req.supabase
      .from("favourites")
      .select("*")
      .eq("user_id", user_id)
      .eq("recipe_id", recipe_id)
      .maybeSingle();

    if (findError) throw findError;

    if (existing) {
      const { error } = await req.supabase
        .from("favourites")
        .delete()
        .eq("id", existing.id)
        .eq("user_id", user_id);

      if (error) throw error;
      
      return res.json({
        message: "Removed from favourites",
        favourited: false,
      });
    } else {
      const { error } = await req.supabase
        .from("favourites")
        .insert([{ user_id, recipe_id }]);

      if (error) throw error;

      return res.json({ message: "Added to favourites", favourited: true });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserFavourites = async (req, res) => {
  try {
    const user_id = req.user.id; // User ID from token

    const { data, error } = await req.supabase
      .from("favourites")
      .select("recipe_id, recipes (*)")
      .eq("user_id", user_id);

    if (error) throw error;

    const favouriteRecipes = data.map((fav) => fav.recipes);
    res.json(favouriteRecipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// RATINGS
// Add or Update Rating
export const rateRecipe = async (req, res) => {
  try {
    const { recipe_id, rating } = req.body;

    if (
      rating !== 0 &&
      (!Number.isInteger(rating) || rating < 1 || rating > 5)
    ) {
      return res.status(400).json({
        error: "Rating must be an integer between 1 and 5, or 0 to remove",
      });
    }

    const user_id = req.user.id; // User ID from token

    if (rating === 0) {
      const { error } = await req.supabase
        .from("ratings")
        .delete()
        .eq("user_id", user_id)
        .eq("recipe_id", recipe_id);

      if (error) throw error;
      return res.json({ message: "Rating removed" });
    }

    // Check if it exists
    const { data: existing, error: findError } = await req.supabase
      .from("ratings")
      .select("id")
      .eq("user_id", user_id)
      .eq("recipe_id", recipe_id)
      .maybeSingle();

    if (findError) throw findError;

    if (existing) {
      const { data, error } = await req.supabase
        .from("ratings")
        .update({ rating })
        .eq("id", existing.id)
        .select();

      if (error) throw error;
      return res.json({ message: "Rating updated", rating: data[0] });
    } else {
      const { data, error } = await req.supabase
        .from("ratings")
        .insert([{ user_id, recipe_id, rating }])
        .select();

      if (error) throw error;
      return res.json({ message: "Rating saved", rating: data[0] });
    }
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get Average Rating for a Recipe
export const getRecipeRating = async (req, res) => {
  try {
    const { recipeId } = req.params;

    // Fetch all ratings for this recipe
    const { data, error } = await supabase
      .from("ratings")
      .select("rating")
      .eq("recipe_id", recipeId);

    if (error) throw error;

    // If no one has rated it yet
    if (data.length === 0) {
      return res.json({ average: 0, count: 0 });
    }

    // Calculate the average
    const sum = data.reduce((acc, curr) => acc + curr.rating, 0);
    const average = (sum / data.length).toFixed(1); // Rounds to 1 decimal place (e.g., 4.5)

    res.json({ average: parseFloat(average), count: data.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
