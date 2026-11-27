import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
import '../styles/pages/fridge.css';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';
import ProfileButton from '../components/ProfileButton';

const INGREDIENT_CATEGORIES = {
  Vegetables: [
    'Spinach', 'Tomatoes', 'Onion', 'Red Onion',
    'Spring Onions', 'Green Onions', 'Garlic',
    'Broccoli', 'Carrots', 'Bell Peppers',
    'Cucumber', 'Mushrooms', 'Potatoes',
    'Sweet Potatoes', 'Courgette', 'Aubergine',
    'Lettuce', 'Celery', 'Cauliflower', 'Peas',
    'Sweetcorn', 'Cabbage', 'Green Beans', 'Avocado'
  ],

  'Proteins and beans': [
    'Eggs', 'Chicken', 'Chicken Breast', 'Beef',
    'Ground Beef', 'Beef Strips', 'Shrimp',
    'Salmon', 'Tuna', 'Tofu', 'Chickpeas',
    'Lentils', 'Black Beans', 'Kidney Beans', 'White Fish'
  ],

  Dairy: [
    'Milk', 'Cheese', 'Cheddar Cheese', 'Feta Cheese',
    'Fresh Mozzarella', 'Parmesan Cheese', 'Butter',
    'Yoghurt', 'Greek Yoghurt', 'Cream',
    'Heavy Cream', 'Sour Cream'
  ],

  Carbohydrates: [
    'Rice', 'Pasta', 'Bread', 'Noodles', 'Oats'
  ],

  'Herbs and flavourings': [
    'Fresh Basil', 'Fresh Parsley', 'Ginger',
    'Lemon', 'Lime', 'Cumin', 'Mustard'
  ],

  'Sauces and cupboard staples': [
    'Flour', 'Olive Oil', 'Soy Sauce', 'Tinned Tomatoes',
    'Water', 'Honey', 'Mayonnaise', 'Vegetable Stock'
  ]
};

export default function Fridge() {
  const navigate = useNavigate();

  const [selected, setSelected] = useState(() =>
    JSON.parse(sessionStorage.getItem('fridgeSelected') || '[]')
  );

  const [recipes, setRecipes] = useState(() =>
    JSON.parse(sessionStorage.getItem('fridgeRecipes') || '[]')
  );

  const [loading, setLoading] = useState(false);

  const [hasSearched, setHasSearched] = useState(() =>
    sessionStorage.getItem('fridgeHasSearched') === 'true'
  );

  const [openCategory, setOpenCategory] = useState('Vegetables');

  useEffect(() => {
    sessionStorage.setItem('fridgeSelected', JSON.stringify(selected));
  }, [selected]);

  useEffect(() => {
    sessionStorage.setItem('fridgeRecipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    sessionStorage.setItem('fridgeHasSearched', String(hasSearched));
  }, [hasSearched]);

  const toggleIngredient = (ingredient) => {
    if (selected.includes(ingredient)) {
      setSelected(selected.filter(i => i !== ingredient));
    } else {
      setSelected([...selected, ingredient]);
    }
  };

  const findRecipes = async () => {
    if (selected.length === 0) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const query = selected.join(',');
      const data = await apiFetch(`/api/recipes/match?ingredients=${query}`);
      setRecipes(data);
    } catch (err) {
      console.error("Error matching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fridge-page">

      <div className="fridge-header">
        <h1 className="fridge-title">Fridge Matcher</h1>
        <ProfileButton />
      </div>

      <p className="fridge-description">
        Tap the ingredients you have, and we'll find recipes you can make right now
      </p>

      {/* Ingredient Selection */}
      <div className="fridge-selection">
        {Object.entries(INGREDIENT_CATEGORIES).map(([category, ingredients]) => {
          const isOpen = openCategory === category;
          const selectedCount = ingredients.filter(ing =>
            selected.includes(ing)
          ).length;

          return (
            <div key={category} className="fridge-category">

              <button
                onClick={() => setOpenCategory(isOpen ? null : category)}
                className="fridge-category-toggle"
              >
                <span>{category}</span>

                <span className="fridge-selected-count">
                  {selectedCount > 0 && (
                    <span className="fridge-count-badge">
                      {selectedCount} selected
                    </span>
                  )}

                  <span>{isOpen ? '−' : '+'}</span>
                </span>
              </button>

              {isOpen && (
                <div className="fridge-ingredients">
                  {ingredients.map(ing => {
                    const isSelected = selected.includes(ing);

                    return (
                      <button
                        key={ing}
                        onClick={() => toggleIngredient(ing)}
                        className={`fridge-ingredient ${isSelected ? 'selected' : ''}`}
                      >
                        {ing}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={findRecipes}
        className="btn-primary fridge-search-btn"
        disabled={selected.length === 0 || loading}
      >
        {loading ? 'Searching...' : `Find recipes with ${selected.length} items`}
      </button>

      {/* Results Section */}
      {hasSearched && (
        <div>
          <h2 className="fridge-results-title">
            {recipes.length > 0 ? `We found ${recipes.length} recipes!` : 'No recipes found'}
          </h2>

          {recipes.length === 0 && !loading && (
            <div className="card fridge-empty-state">
              <p className="fridge-empty-emoji">🥺</p>
              <p className="fridge-empty-message">
                We couldn't find any matches.
              </p>
              <p className="fridge-empty-description">Try adding more ingredients.</p>
            </div>
          )}

          <div className="fridge-recipe-grid">
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      )}

      <div className="fridge-back-container">
        <p onClick={() => navigate('/pantry')}
          className="fridge-back-btn">
          ← Back to Pantry
        </p>
      </div>

      <TabBar />
    </div>
  );
}