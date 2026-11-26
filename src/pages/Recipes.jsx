import { supabase } from '../supabaseClient';
import { useState, useEffect } from 'react';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';
import AddRecipeModal from '../components/AddRecipeModal';
import ImportSocialModal from '../components/ImportSocialModal';
import ProfileButton from '../components/ProfileButton';

const DIETARY_FILTERS = ['halal', 'vegetarian', 'vegan', 'gluten-free', 'high-protein'];

const SORT_OPTIONS = ['quick']

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  useEffect(() => {
    async function fetchRecipesAndProfile() {
      try {
        const data = await apiFetch('/api/recipes');
        setRecipes(data);

        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile, error } = await supabase
            .from('profiles')
            .select('dietary_preferences')
            .eq('id', user.id)
            .single();

          if (error) throw error;

          if (profile?.dietary_preferences?.length > 0) {
            setActiveFilters(profile.dietary_preferences);
          }
        }
      } catch (err) {
        console.error("Error fetching recipes:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchRecipesAndProfile();
  }, []);

  // Handle search and filtering 
  useEffect(() => {
    let result = recipes;

    // Dietary tag
    const selectedDietaryFilters = activeFilters.filter(
      filter => DIETARY_FILTERS.includes(filter)
    );

    if (selectedDietaryFilters.length > 0) {
      result = result.filter(recipe =>
        selectedDietaryFilters.every(filter =>
          recipe.dietary_tags?.includes(filter)
        )
      );
    }

    // Search query (name or cuisine)
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(recipe =>
        recipe.name.toLowerCase().includes(lowerQuery) ||
        recipe.cuisine.toLowerCase().includes(lowerQuery)
      );
    }

    if (activeFilters.includes('quick')) {
      result = [...result].sort(
        (a, b) => (a.time_minutes ?? Infinity) - (b.time_minutes ?? Infinity)
      );
    }

    setFilteredRecipes(result);
  }, [searchQuery, activeFilters, recipes]);

  const toggleFilter = (filter) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading recipes...</p>;

  return (
    <div style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto', width: '100%', minHeight: '100vh', backgroundColor: 'var(--oat-100)' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px' }}>Recipes</h1>
        <ProfileButton />
      </div>

      {/* Search Bar */}
      <div style={{ position: 'relative', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '15px', border: '1px solid var(--oat-300)', backgroundColor: 'var(--oat-50)', fontSize: '16px', outline: 'none' }}
        />
        <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>🔍</span>
      </div>

      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '20px', scrollbarWidth: 'none' }}>
        <button
          onClick={() => { setActiveFilters([]); setSearchQuery(''); }}
          style={{
            padding: '8px 12px',
            borderRadius: '20px',
            border: '1px solid var(--aubergine-900)',
            backgroundColor: activeFilters.length === 0 && !searchQuery.trim()
              ? 'var(--aubergine-900)'
              : 'transparent',
            color: activeFilters.length === 0 && !searchQuery.trim()
              ? 'white'
              : 'var(--aubergine-900)',
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            cursor: 'pointer'
          }}
        >
          All
        </button>
        {DIETARY_FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => toggleFilter(filter)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid var(--aubergine-900)',
              backgroundColor: activeFilters.includes(filter) ? 'var(--aubergine-900)' : 'transparent',
              color: activeFilters.includes(filter) ? 'white' : 'var(--aubergine-900)',
              fontWeight: 'bold',
              textTransform: 'capitalize',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            {filter}
          </button>
        ))}

        {SORT_OPTIONS.map(filter => (
          <button
            key={filter}
            onClick={() => toggleFilter(filter)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid var(--aubergine-900)',
              backgroundColor: activeFilters.includes(filter)
                ? 'var(--aubergine-900)'
                : 'transparent',
              color: activeFilters.includes(filter)
                ? 'white'
                : 'var(--aubergine-900)',
              fontWeight: 'bold',
              textTransform: 'capitalize',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            {filter === 'quick' ? 'Quickest First' : filter}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ fontSize: '30px', marginBottom: '10px' }}>🔍</p>
          <p style={{ fontWeight: 'bold' }}>No recipes found</p>
          <p style={{ fontSize: '14px', color: 'var(--aubergine-700)' }}>Try a different search or filter.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id || recipe.name} recipe={recipe} />
          ))}
        </div>
      )}

      {/* Import Btn */}
      <button
        onClick={() => setShowImportModal(true)}
        style={{
          position: 'fixed', bottom: '180px', right: '20px',
          zIndex: 900, width: '60px', height: '60px', borderRadius: '50%',
          backgroundColor: 'var(--aubergine-900)', color: 'white', border: '2px solid var(--oat-50)',
          fontSize: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center',
          cursor: 'pointer', boxShadow: '0 4px 0 var(--aubergine-900)'
        }}>
        📱
      </button>

      {/* Add Recipe Btn */}
      <button
        onClick={() => setShowAddModal(true)}
        style={{
          position: 'fixed', bottom: '100px', right: '20px',
          zIndex: 900, width: '60px', height: '60px', borderRadius: '50%',
          backgroundColor: 'var(--terracotta-700)', color: 'white', border: '2px solid var(--aubergine-900)',
          fontSize: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center',
          cursor: 'pointer', boxShadow: '0 4px 0 var(--aubergine-900)', paddingBottom: '5px'
        }}>
        +
      </button>

      {/* Add Recipe Modal */}
      {showAddModal && (
        <AddRecipeModal
          onClose={() => setShowAddModal(false)}
          onRecipeAdded={(newRecipe) => {
            setRecipes(prevRecipes => [newRecipe, ...prevRecipes]);
            setSearchQuery('');
            setActiveFilters([]);
          }}
        />
      )}

      {/* Import Social Recipe Modal */}
      {showImportModal && (
        <ImportSocialModal
          onClose={() => setShowImportModal(false)}
          onRecipeImported={(newRecipe) => {
            setRecipes(prevRecipes => [newRecipe, ...prevRecipes]);
            setSearchQuery('');
            setActiveFilters([]);
          }}
        />
      )}

      <TabBar />
    </div>
  );
}