import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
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
    <div style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto', width: '100%', minHeight: '100vh', backgroundColor: 'var(--oat-100)' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px' }}>Fridge Matcher</h1>
        <ProfileButton />
      </div>

      <p style={{ color: 'var(--aubergine-700)', marginBottom: '20px', fontSize: '14px' }}>
        Tap the ingredients you have, and we'll find recipes you can make right now
      </p>

      {/* Ingredient Selection */}
      <div style={{ marginBottom: '30px' }}>
        {Object.entries(INGREDIENT_CATEGORIES).map(([category, ingredients]) => {
          const isOpen = openCategory === category;
          const selectedCount = ingredients.filter(ing =>
            selected.includes(ing)
          ).length;

          return (
            <div
              key={category}
              style={{
                marginBottom: '10px', border: '1px solid var(--aubergine-300)',
                borderRadius: '12px', overflow: 'hidden', backgroundColor: 'white'
              }}
            >
              <button
                onClick={() => setOpenCategory(isOpen ? null : category)}
                style={{
                  width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '16px', border: 'none', backgroundColor: 'transparent',
                  color: 'var(--aubergine-900)', fontFamily: 'var(--font-body)',
                  fontWeight: 'bold', fontSize: '15px', cursor: 'pointer'
                }}
              >
                <span>{category}</span>

                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {selectedCount > 0 && (
                    <span style={{
                      backgroundColor: 'var(--aubergine-900)', color: 'white',
                      borderRadius: '20px', padding: '3px 9px', fontSize: '12px'
                    }}>
                      {selectedCount} selected
                    </span>
                  )}

                  <span>{isOpen ? '−' : '+'}</span>
                </span>
              </button>

              {isOpen && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '0 12px 14px' }}>
                  {ingredients.map(ing => {
                    const isSelected = selected.includes(ing);

                    return (
                      <button
                        key={ing}
                        onClick={() => toggleIngredient(ing)}
                        style={{
                          padding: '9px 13px', borderRadius: '20px',
                          border: '1px solid var(--aubergine-900)',
                          backgroundColor: isSelected
                            ? 'var(--aubergine-900)'
                            : 'transparent',
                          color: isSelected
                            ? 'white'
                            : 'var(--aubergine-900)',
                          fontFamily: 'var(--font-body)', fontWeight: 'bold', fontSize: '13px',
                          cursor: 'pointer'
                        }}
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
        className="btn-primary"
        style={{ width: '100%', marginBottom: '30px', opacity: selected.length === 0 ? 0.5 : 1 }}
        disabled={selected.length === 0 || loading}
      >
        {loading ? 'Searching...' : `Find recipes with ${selected.length} items`}
      </button>

      {/* Results Section */}
      {hasSearched && (
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', marginBottom: '15px' }}>
            {recipes.length > 0 ? `We found ${recipes.length} recipes!` : 'No recipes found'}
          </h2>

          {recipes.length === 0 && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '30px' }}>
              <p style={{ fontSize: '30px', marginBottom: '10px' }}>🥺</p>
              <p style={{ fontWeight: 'bold' }}>We couldn't find any matches.</p>
              <p style={{ fontSize: '14px', color: 'var(--aubergine-700)' }}>Try adding more ingredients.</p>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <p onClick={() => navigate('/pantry')} style={{ color: 'var(--terracotta-500)', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
          ← Back to Pantry
        </p>
      </div>

      <TabBar />
    </div>
  );
}