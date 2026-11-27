import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
import CookingMode from '../components/CookingMode';
import { ingredientsMatch } from '../utils/ingredientUtils';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [isCooking, setIsCooking] = useState(false);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingCount, setRatingCount] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [isRating, setIsRating] = useState(false);
  const [pantryItems, setPantryItems] = useState([]);
  const [ingredientOverrides, setIngredientOverrides] = useState({});
  const [isAddingToList, setIsAddingToList] = useState(false);
  const [shoppingListMessage, setShoppingListMessage] = useState('');
  const [shoppingListError, setShoppingListError] = useState('');

  useEffect(() => {
    async function fetchRecipeAndRating() {
      try {
        const data = await apiFetch(`/api/recipes/${id}`);
        setRecipe(data);

        try {
          const pantryData = await apiFetch('/api/pantry');
          setPantryItems(pantryData);
        } catch (pantryError) {
          console.error('Error fetching pantry:', pantryError);
        }

        const ratingsData = await apiFetch(`/api/interactions/ratings/${id}`);
        setAverageRating(ratingsData.average);
        setRatingCount(ratingsData.count);
      } catch (err) {
        console.error("Error fetching recipe/rating:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchRecipeAndRating();
  }, [id]);

  const handleRating = async (value) => {
    const newRating = value === userRating ? 0 : value;

    setUserRating(newRating);
    setHasVoted(newRating > 0);
    setIsRating(true);

    try {
      await apiFetch(`/api/interactions/ratings`, {
        method: 'POST',
        body: JSON.stringify({ recipe_id: id, rating: newRating }),
      });

      const ratingsData = await apiFetch(`/api/interactions/ratings/${id}`);
      setAverageRating(ratingsData.average);
      setRatingCount(ratingsData.count);
    } catch (err) {
      console.error("Error submitting rating:", err);
    } finally {
      setIsRating(false);
    }
  };

  const handleAddMissingToList = async () => {
    const missingIngredients = (recipe.ingredients || []).filter(
      (ing, idx) => {
        const hasIngredient =
          ingredientOverrides[idx] ??
          pantryItems.some(item =>
            ingredientsMatch(ing, item.ingredient_name)
          );

        return !hasIngredient;
      }
    );

    setShoppingListMessage('');
    setShoppingListError('');

    if (missingIngredients.length === 0) {
      setShoppingListMessage('You already have all the ingredients!');
      return;
    }

    try {
      setIsAddingToList(true);

      const existingItems = await apiFetch('/api/shopping-list');

      const existingNames = new Set(
        existingItems.map(item =>
          item.ingredient_name.trim().toLowerCase()
        )
      );

      let addedCount = 0;
      let skippedCount = 0;

      for (const ing of missingIngredients) {
        const normalisedName = ing.trim().toLowerCase();

        if (existingNames.has(normalisedName)) {
          skippedCount++;
          continue;
        }

        await apiFetch('/api/shopping-list', {
          method: 'POST',
          body: JSON.stringify({
            ingredient_name: ing,
            quantity: recipe.ingredient_quantities?.[ing] || null,
          }),
        });

        existingNames.add(normalisedName);
        addedCount++;
      }

      if (addedCount > 0 && skippedCount > 0) {
        setShoppingListMessage(
          `${addedCount} item(s) added. ${skippedCount} already on your list.`
        );
      } else if (addedCount > 0) {
        setShoppingListMessage(
          `${addedCount} missing ingredient(s) added to your shopping list!`
        );
      } else {
        setShoppingListMessage(
          'All missing ingredients are already on your shopping list!'
        );
      }

    } catch (err) {
      console.error('Error adding missing ingredients:', err);
      setShoppingListError(
        'Something went wrong while adding ingredients. Please check your shopping list.'
      );
    } finally {
      setIsAddingToList(false);
    }
  };

  if (loading) return <p className="recipe-details-status">Loading recipe...</p>;
  if (!recipe) return <p className="recipe-details-status">Recipe not found</p>;

  const hasImage = Boolean(recipe.image_url?.trim());

  return (
    <div className="recipe-details-page">

      {/* Top Image Section */}
      <div className={`recipe-details-image-section ${hasImage
        ? 'recipe-details-image-section--with-image'
        : ''
        }`}
      >
        {hasImage && (
          <img
            className="recipe-details-image"
            src={recipe.image_url}
            alt={recipe.name}
            onError={(e) => {
              e.currentTarget.classList.add(
                'recipe-details-image--hidden'
              );
            }}
          />
        )}

        {/* Back Button */}
        <button
          type="button"
          className="recipe-details-back-button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          ←
        </button>
      </div>

      {/* Content Section */}
      <div className={`recipe-details-content ${hasImage
        ? 'recipe-details-content--with-image'
        : ''
        }`}
      >

        <h1 className="recipe-details-title">
          {recipe.name}
        </h1>

        <div className="recipe-details-meta">
          <span>⏱ {recipe.time_minutes} min</span>
          <span>🍽 {recipe.servings} servings</span>
          <span>🌍 {recipe.cuisine}</span>
        </div>

        {/* Rating Section */}
        <div className="recipe-details-rating">
          <div className="recipe-details-stars">
            {[1, 2, 3, 4, 5].map(star => {
              const displayRating = hasVoted
                ? userRating
                : Math.round(averageRating);

              return (
                <button
                  type="button"
                  key={star}
                  className="recipe-details-star"
                  onClick={() => handleRating(star)}
                  disabled={isRating}
                  aria-label={`Rate ${star} out of 5`}
                >
                  {star <= displayRating ? '⭐' : '☆'}
                </button>
              );
            })}
          </div>

          <span className="recipe-details-rating-text">
            {averageRating > 0
              ? `${averageRating} (${ratingCount})`
              : 'No ratings yet'}
          </span>
        </div>

        {/* Dietary Tags */}
        <div className="recipe-details-tags">
          {recipe.dietary_tags?.map(tag => (
            <span key={tag}
              className="tag-fresh recipe-details-tag"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Ingredients */}
        <div className="recipe-details-section-heading">
          <h2>Ingredients</h2>
          <span>For {recipe.servings} people</span>
        </div>

        <div className="ingredient-grid">
          {recipe.ingredients?.map((ing, idx) => {
            const hasIngredient =
              ingredientOverrides[idx] ??
              pantryItems.some(item =>
                ingredientsMatch(ing, item.ingredient_name)
              );

            const quantity = recipe.ingredient_quantities?.[ing];

            return (
              <label
                key={idx}
                className={`card recipe-ingredient ${hasIngredient
                  ? 'recipe-ingredient--have'
                  : 'recipe-ingredient--missing'
                  }`}
              >
                <span className="recipe-ingredient-name">
                  {quantity
                    ? `${quantity} ${ing}`
                    : ing}
                </span>

                <div className={`recipe-ingredient-status ${hasIngredient
                  ? 'recipe-ingredient-status--have'
                  : 'recipe-ingredient-status--missing'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={hasIngredient}
                    onChange={(e) =>
                      setIngredientOverrides(current => ({
                        ...current,
                        [idx]: e.target.checked,
                      }))
                    }
                    aria-label={`${ing}: ${hasIngredient ? 'Have' : 'Missing'
                      }`}
                  />

                  {hasIngredient ? '✓ Have' : 'Missing'}
                </div>
              </label>
            );
          })}
        </div>

        {/* Instructions */}
        <h2 className="recipe-details-subheading">Instructions</h2>

        <div className="card recipe-details-instructions">
          <ol style={{ paddingLeft: '25px', margin: 0 }}>
            {recipe.instructions
              .replace(/\r?\n/g, ' ')
              .split(/(?<=\.)\s+(?=\d+\.)/)
              .map(step => step.trim())
              .filter(step => step.length > 0)
              .map((step, idx) => (
                <li key={idx}>
                  {step.replace(/^\d+\.\s*/, '')}
                </li>
              ))}
          </ol>
        </div>

        {/* Action Buttons */}
        <button
          className="btn-primary recipe-details-action"
          onClick={() => setIsCooking(true)}
          disabled={!recipe.instructions?.trim()}
        >
          Start cooking
        </button>

        <button className="btn-secondary recipe-details-action recipe-details-action--secondary"
          onClick={handleAddMissingToList}
          disabled={isAddingToList}>
          {isAddingToList ? 'Adding ingredients...' : 'Add missing items to shopping list'}
        </button>

        <button
          type="button"
          className="shopping-list-link"
          onClick={() => navigate('/shopping-list')}
        >
          <span>View your shopping list</span>
          <span aria-hidden="true">→</span>
        </button>

        {shoppingListMessage && (
          <p
            className="recipe-details-feedback recipe-details-feedback--success"
            role="status"
          >
            {shoppingListMessage}
          </p>
        )}

        {shoppingListError && (
          <p
            className="recipe-details-feedback recipe-details-feedback--error"
            role="alert"
          >
            {shoppingListError}
          </p>
        )}
      </div>

      {
        isCooking && (
          <CookingMode
            recipe={recipe}
            onClose={() => setIsCooking(false)}
          />
        )
      }
    </div >
  );
}