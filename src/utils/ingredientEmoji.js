export const getIngredientEmoji = (name) => {
  const ingredient = name.toLowerCase();

  if (ingredient.includes("milk")) return "🥛";
  if (ingredient.includes("butter")) return "🧈";
  if (ingredient.includes("chicken")) return "🍗";
  if (ingredient.includes("egg")) return "🥚";
  if (ingredient.includes("cheese")) return "🧀";
  if (ingredient.includes("bread")) return "🍞";
  if (ingredient.includes("tomato")) return "🍅";
  if (ingredient.includes("spinach")) return "🥬";
  if (ingredient.includes("fish")) return "🐟";
  if (ingredient.includes("orange")) return "🍊";
  if (ingredient.includes("apple")) return "🍎";
  if (ingredient.includes("banana")) return "🍌";
  if (ingredient.includes("carrot")) return "🥕";
  if (ingredient.includes("potato")) return "🥔";

  return "🥗";
};
