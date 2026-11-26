const INGREDIENT_ALIASES = {
  aubergine: "eggplant",
  courgette: "zucchini",
  yoghurt: "yogurt",
  "spring onion": "green onion",
};

export const normaliseIngredient = (ingredient) => {
  if (typeof ingredient !== "string") return "";

  let cleaned = ingredient
    .toLowerCase()
    .trim()
    .replace(/^\d+(\.\d+)?\s*/, "")
    .replace(/^(a|an)\s+/, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  cleaned = INGREDIENT_ALIASES[cleaned] || cleaned;

  if (cleaned.endsWith("ies")) {
    cleaned = cleaned.slice(0, -3) + "y";
  } else if (cleaned.endsWith("oes")) {
    cleaned = cleaned.slice(0, -2);
  } else if (cleaned.endsWith("s") && !cleaned.endsWith("ss")) {
    cleaned = cleaned.slice(0, -1);
  }

  return cleaned;
};

export const ingredientsMatch = (first, second) => {
  const a = normaliseIngredient(first);
  const b = normaliseIngredient(second);

  return Boolean(a && b && (a === b || a.includes(b) || b.includes(a)));
};
