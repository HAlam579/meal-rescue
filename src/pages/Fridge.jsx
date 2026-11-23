import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';

const COMMON_INGREDIENTS = [
  'Eggs', 'Spinach', 'Chicken', 'Rice', 'Pasta', 'Tomatoes', 
  'Garlic', 'Milk', 'Cheese', 'Butter', 'Onion', 'Broccoli', 
  'Carrots', 'Tofu', 'Beef', 'Shrimp', 'Chickpeas', 'Lentils'
];

export default function Fridge() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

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
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>✕</button>
      </div>

      <p style={{ color: 'var(--aubergine-700)', marginBottom: '20px', fontSize: '14px' }}>
        Tap the ingredients you have, and we'll find recipes you can make right now
      </p>

      {/* Ingredient Selection */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
        {COMMON_INGREDIENTS.map(ing => {
          const isSelected = selected.includes(ing);
          return (
            <button
              key={ing}
              onClick={() => toggleIngredient(ing)}
              style={{
                padding: '10px 16px',
                borderRadius: '20px',
                border: '2px solid var(--aubergine-900)',
                backgroundColor: isSelected ? 'var(--aubergine-900)' : 'transparent',
                color: isSelected ? 'white' : 'var(--aubergine-900)',
                fontFamily: 'var(--font-body)',
                fontWeight: 'bold',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.1s ease'
              }}
            >
              {ing}
            </button>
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