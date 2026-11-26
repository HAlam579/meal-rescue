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

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading recipe...</p>;
  if (!recipe) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Recipe not found.</p>;

  return (
    <div style={{ paddingBottom: '100px', backgroundColor: 'var(--oat-100)', minHeight: '100vh' }}>

      {/* Top Image Section */}
      <div style={{ position: 'relative', height: recipe.image_url?.trim() ? '300px' : '70px', width: '100%' }}>
        {recipe.image_url?.trim() && (
          <img
            src={recipe.image_url}
            alt={recipe.name}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}

        {/* Back Button */}
        <button onClick={() => navigate(-1)}
          style={{
            position: 'absolute', top: '20px', left: '20px', width: '40px', height: '40px',
            borderRadius: '50%', backgroundColor: 'var(--oat-50)', border: '1px solid var(--aubergine-900)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            fontSize: '20px', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
          }} >
          ←
        </button>
      </div>

      {/* Content Section */}
      <div style={{ padding: '20px', backgroundColor: 'var(--oat-100)', borderTopLeftRadius: '30px', borderTopRightRadius: '30px', marginTop: recipe.image_url?.trim() ? '-30px' : '0px', position: 'relative', zIndex: 10 }}>

        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', lineHeight: '1.2', marginBottom: '10px', color: 'var(--aubergine-900)' }}>
          {recipe.name}
        </h1>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', fontSize: '14px', color: 'var(--aubergine-700)', fontWeight: 'bold' }}>
          <span>⏱ {recipe.time_minutes} min</span>
          <span>🍽 {recipe.servings} servings</span>
          <span>🌍 {recipe.cuisine}</span>
        </div>

        {/* Rating Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '2px', fontSize: '20px' }}>
            {[1, 2, 3, 4, 5].map(star => {
              const displayRating = hasVoted ? userRating : Math.round(averageRating);
              return (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  disabled={isRating}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: isRating ? 0.5 : 1, padding: 0 }}
                >
                  {star <= displayRating ? '⭐' : '☆'}
                </button>
              );
            })}
          </div>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: 'var(--aubergine-700)' }}>
            {averageRating > 0 ? `${averageRating} (${ratingCount})` : 'No ratings yet'}
          </span>
        </div>

        {/* Dietary Tags */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '25px' }}>
          {recipe.dietary_tags?.map(tag => (
            <span key={tag} className="tag-fresh" style={{ textTransform: 'capitalize' }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Ingredients */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px' }}>Ingredients</h2>
          <span style={{ fontSize: '12px', color: 'var(--aubergine-700)' }}>For {recipe.servings} people</span>
        </div>

        <div className="ingredient-grid" style={{ marginBottom: '30px' }}>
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
                className="card"
                style={{
                  padding: '12px', display: 'flex', flexDirection: 'column',
                  gap: '8px', cursor: 'pointer',
                  border: hasIngredient
                    ? '1px solid var(--olive-600)'
                    : '1px solid var(--terracotta-500)',
                }}
              >
                <span style={{
                  fontWeight: 'bold', fontSize: '14px', color: 'var(--aubergine-900)'
                }}>
                  {quantity ? `${quantity} ${ing}` : ing}
                </span>

                <div style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  fontSize: '12px', fontWeight: 'bold',
                  color: hasIngredient
                    ? 'var(--olive-600)'
                    : 'var(--terracotta-700)',
                }}>
                  <input
                    type="checkbox"
                    checked={hasIngredient}
                    onChange={(e) =>
                      setIngredientOverrides(current => ({
                        ...current,
                        [idx]: e.target.checked,
                      }))
                    }
                    aria-label={`${ing}: ${hasIngredient ? 'Have' : 'Missing'}`}
                  />

                  {hasIngredient ? '✓ Have' : 'Missing'}
                </div>
              </label>
            );
          })}
        </div>

        {/* Instructions */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', marginBottom: '15px' }}>Instructions</h2>

        <div className="card" style={{ marginBottom: '30px' }}>
          <ol style={{ paddingLeft: '25px', margin: 0 }}>
            {recipe.instructions
              .replace(/\r?\n/g, ' ')
              .split(/(?<=\.)\s+(?=\d+\.)/)
              .map(step => step.trim())
              .filter(step => step.length > 0)
              .map((step, idx) => (
                <li
                  key={idx}
                  style={{
                    marginBottom: '15px',
                    lineHeight: '1.7',
                    paddingLeft: '5px',
                  }}
                >
                  {step.replace(/^\d+\.\s*/, '')}
                </li>
              ))}
          </ol>
        </div>

        {/* Action Buttons */}
        <button
          className="btn-primary"
          style={{ width: '100%', marginBottom: '15px' }}
          onClick={() => setIsCooking(true)}
          disabled={!recipe.instructions?.trim()}
        >
          Start cooking
        </button>

        <button className="btn-secondary"
          style={{ width: '100%' }}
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
            role="status"
            style={{
              color: 'var(--olive-600)', fontWeight: 'bold', textAlign: 'center',
              marginTop: '12px', fontSize: '14px',
            }}>
            {shoppingListMessage}
          </p>
        )}

        {shoppingListError && (
          <p
            role="alert"
            style={{
              color: 'var(--berry-600)', fontWeight: 'bold', textAlign: 'center',
              marginTop: '12px', fontSize: '14px'
            }}>
            {shoppingListError}
          </p>
        )}
      </div>

      {isCooking && (
        <CookingMode
          recipe={recipe}
          onClose={() => setIsCooking(false)}
        />
      )}
    </div>
  );
}