const isValidId = (id) =>
  /^\d+$/.test(id) && Number.isSafeInteger(Number(id)) && Number(id) > 0;

// Get all shopping list items
export const getShoppingList = async (req, res) => {
  try {
    const user_id = req.user.id;

    const { data, error } = await req.supabase
      .from("shopping_list")
      .select("*")
      .eq("user_id", user_id)
      .order("is_checked", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addShoppingListItem = async (req, res) => {
  try {
    const { ingredient_name, quantity } = req.body;

    if (typeof ingredient_name !== "string" || !ingredient_name.trim()) {
      return res.status(400).json({
        error: "Ingredient name is required",
      });
    }

    if (
      quantity !== undefined &&
      quantity !== null &&
      typeof quantity !== "string"
    ) {
      return res.status(400).json({
        error: "Quantity must be text",
      });
    }

    const user_id = req.user.id;

    const { data, error } = await req.supabase
      .from("shopping_list")
      .insert({
        ingredient_name: ingredient_name.trim(),
        quantity:
          typeof quantity === "string" && quantity.trim()
            ? quantity.trim()
            : null,
        user_id,
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update the quantity or checked status of an item
export const updateShoppingListItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, is_checked } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        error: "Invalid shopping list item ID",
      });
    }

    const updates = {};

    if (quantity !== undefined) {
      if (quantity !== null && typeof quantity !== "string") {
        return res.status(400).json({
          error: "Quantity must be text or null",
        });
      }

      updates.quantity =
        typeof quantity === "string" && quantity.trim()
          ? quantity.trim()
          : null;
    }

    if (is_checked !== undefined) {
      if (typeof is_checked !== "boolean") {
        return res.status(400).json({
          error: "Checked status must be true or false",
        });
      }

      updates.is_checked = is_checked;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid fields provided to update",
      });
    }

    const user_id = req.user.id;

    const { data, error } = await req.supabase
      .from("shopping_list")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user_id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        error: "Shopping list item not found",
      });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteShoppingListItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        error: "Invalid shopping list item ID",
      });
    }

    const user_id = req.user.id;

    const { data, error } = await req.supabase
      .from("shopping_list")
      .delete()
      .eq("id", id)
      .eq("user_id", user_id)
      .select("id")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        error: "Shopping list item not found",
      });
    }

    res.json({ message: "Shopping list item deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
