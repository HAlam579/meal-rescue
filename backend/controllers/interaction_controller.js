import { supabase } from "../config/supabase.js";

// Favourites
export const toggleFavourite = async (req, res) => {
  try {
    const { user_id, recipe_id } = req.body;

    const { data: existing } = await supabase
      .from("favourites")
      .select("*")
      .eq("user_id", user_id)
      .eq("recipe_id", recipe_id)
      .single();

    if (existing) {
      await supabase.from("favourites").delete().eq("id", existing.id);
      return res.json({
        message: "Removed from favourites",
        favourited: false,
      });
    } else {
      await supabase.from("favourites").insert([{ user_id, recipe_id }]);
      return res.json({ message: "Added to favourites", favourited: true });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserFavourites = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const { data, error } = await supabase
      .from('favourites')
      .select('recipe_id, recipes (*)')
      .eq('user_id', userId);

    if (error) throw error;
    
    const favouriteRecipes = data.map(fav => fav.recipes);
    res.json(favouriteRecipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
