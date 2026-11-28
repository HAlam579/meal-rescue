import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import FeedbackMessage from '../components/FeedbackMessage';
import RecipeCard from '../components/RecipeCard';
import ProfileButton from '../components/ProfileButton';
import AddIngredientForm from '../components/AddIngredientForm';
import AddRecipeModal from '../components/AddRecipeModal';
import { getIngredientEmoji } from '../utils/ingredientEmoji';
import { getDaysUntilExpiry, getExpiryMessage } from '../utils/dateUtils';
import ScannerModal from '../components/ScannerModal';
import ImportSocialModal from '../components/ImportSocialModal';

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good morning,';
  if (hour < 17) return 'Good afternoon,';
  return 'Good evening,';
}

export default function Home() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('there');
  const [expiringItems, setExpiringItems] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isQuickAdding, setIsQuickAdding] = useState(false);

  const [showAddRecipe, setShowAddRecipe] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [showSocialImporter, setShowSocialImporter] = useState(false);

  const handleQuickAdd = async ({ ingredient_name, expiry_date }) => {
    setIsQuickAdding(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await apiFetch('/api/pantry', {
        method: 'POST',
        body: JSON.stringify({
          ingredient_name, expiry_date
        })
      });

      // Refresh expiring items
      const pantryData = await apiFetch('/api/pantry/eat-me-first');
      setExpiringItems(pantryData.expiring_items || []);

      setSuccessMessage(`${ingredient_name} added to your pantry!`);

      return true;

    } catch (err) {
      console.error('Error quick adding:', err);
      setErrorMessage('Failed to add item. Please try again.');

      return false;

    } finally {
      setIsQuickAdding(false)
    }
  };

  const handleScanComplete = async (scannedItems) => {
    let addedCount = 0;

    try {
      for (const item of scannedItems) {
        await apiFetch('/api/pantry', {
          method: 'POST',
          body: JSON.stringify({
            ingredient_name: item.ingredient_name,
            expiry_date: item.expiry_date
          })
        });

        addedCount++;
      }

      const pantryData = await apiFetch('/api/pantry/eat-me-first');
      setExpiringItems(pantryData.expiring_items || []);

      setShowScanner(false);
      setErrorMessage('');
      setSuccessMessage(
        `${addedCount} ${addedCount === 1 ? 'ingredient has' : 'ingredients have'} been added to your pantry!`
      );

    } catch (err) {
      console.error('Error adding scanned items:', err);
      setErrorMessage(
        addedCount > 0
          ? `${addedCount} of ${scannedItems.length} ingredients were added.`
          : 'Failed to add scanned ingredients. Please try again.'
      );
      setSuccessMessage('');
      setShowScanner(false);
    }
  };

  const handleRecipeImported = (recipe) => {
    setRecipes(current =>
      [recipe, ...current.filter(item => item.id !== recipe.id)].slice(0, 6)
    );

    setShowSocialImporter(false);
    setSuccessMessage('Recipe imported successfully!');
    setErrorMessage('');
  };

  const handleRecipeAdded = (recipe) => {
    setRecipes(current =>
      [recipe, ...current.filter(item => item.id !== recipe.id)].slice(0, 6)
    );

    setShowAddRecipe(false);
    setSuccessMessage('Recipe added successfully!');
    setErrorMessage('');
  };

  useEffect(() => {
    async function loadData() {
      try {
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          // Profile Fetching
          const { data: profile, error } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('id', user.id)
            .maybeSingle();

          if (error) console.error("Error fetching profile:", error);

          if (profile) {
            if (profile.display_name) setUserName(profile.display_name);
          } else if (user?.email) {
            const name = user.email.split('@')[0];
            setUserName(name.charAt(0).toUpperCase() + name.slice(1));
          }
        }

        // Get expiring items
        const pantryData = await apiFetch('/api/pantry/eat-me-first');
        setExpiringItems(pantryData.expiring_items || []);

        // Get recipes
        const recipeData = await apiFetch('/api/recipes');
        setRecipes(recipeData.slice(0, 6));

      } catch (err) {
        console.error("Error loading dashboard:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) return <p className="home-loading">Loading...</p>;

  return (
    <div className="home-page">

      <div className="home-header">
        <div>
          <p className="home-greeting">{getGreeting()}</p>
          <h2 className="home-user-name">{userName}</h2>
        </div>

        <ProfileButton />

      </div>

      {/* Main Title */}
      <h1 className='home-title'>
        What do you want to cook today?
      </h1>

      {/* Quick Actions Ribbon */}
      <div className="home-quick-actions">

        <button
          type="button"
          className="home-quick-actions__item"
          onClick={() => setShowScanner(true)}
        >
          <span className="home-quick-actions__icon">📷</span>
          <span className="home-quick-actions__label">Scan</span>
        </button>

        <button
          type="button"
          className="home-quick-actions__item"
          onClick={() => setShowAddRecipe(true)}
        >
          <span className="home-quick-actions__icon">➕</span>
          <span className="home-quick-actions__label">Add</span>
        </button>

        <button
          type="button"
          className="home-quick-actions__item"
          onClick={() => setShowSocialImporter(true)}
        >
          <span className="home-quick-actions__icon">📱</span>
          <span className="home-quick-actions__label">Socials</span>
        </button>

        <button
          type="button"
          className="home-quick-actions__item"
          onClick={() => navigate('/shopping-list')}
        >
          <span className="home-quick-actions__icon">🛒</span>
          <span className="home-quick-actions__label">Shop</span>
        </button>

      </div>

      {/* Add Ingredient Input */}
      <div className="home-quick-add">
        <p className="home-quick-add__label">Add to your kitchen</p>

        <AddIngredientForm
          onAdd={handleQuickAdd}
          isAdding={isQuickAdding}
          buttonLabel='+'
          compact
        />

        <div className="home-fridge-link">
          <p onClick={() => navigate('/fridge')}
            style={{ color: 'var(--terracotta-700)', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
            Or find recipes with what I have →
          </p>
        </div>
      </div>

      {/* Use Soon Section */}
      <div className="home-section">
        <div className="home-section__header">
          <h3>Use soon</h3>
          <span
            className="home-section__link"
            onClick={() => navigate('/pantry')}
          >
            See all</span>
        </div>

        {expiringItems.length === 0 ? (
          <div className="card home-empty-state">
            Your fridge is safe! No items expiring soon.
          </div>
        ) : (
          <div className="home-expiring-list">

            {expiringItems.map((item, idx) => {
              const days = getDaysUntilExpiry(item.expiry_date);

              return (
                <div key={item.id || idx} className="card home-expiring-item">

                  <div className="home-expiring-item__details">

                    {/* Ingredient Emoji */}
                    <span className="home-expiring-item__emoji">
                      {getIngredientEmoji(item.ingredient_name)}
                    </span>

                    <div>
                      {/* Ingredient Name */}
                      <p className="home-expiring-item__name">
                        {item.ingredient_name}
                      </p>

                      {/* Expiry Message */}
                      <p className="home-expiring-item__expiry">
                        {getExpiryMessage(days)}
                      </p>
                    </div>
                  </div>

                  {/* Expiry Status Tag */}
                  {days < 0 ? (
                    <span className="tag-expired"> Expired </span>
                  ) : days <= 2 ? (
                    <span className="tag-use-soon"> ⚠️ Use soon </span>
                  ) : (
                    <span className="tag-fresh"> ✅ Fresh </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cook Now Section */}
      <div>
        <div className="home-section__header">
          <h3>Cook now</h3>
          <span
            className="home-section__link"
            onClick={() => navigate('/recipes')}
          >
            See all →
          </span>
        </div>

        <div className="home-recipe-grid">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      {showScanner && (
        <ScannerModal
          onClose={() => setShowScanner(false)}
          onScanComplete={handleScanComplete}
        />
      )}

      {showSocialImporter && (
        <ImportSocialModal
          onClose={() => setShowSocialImporter(false)}
          onRecipeImported={handleRecipeImported}
        />
      )}

      {showAddRecipe && (
        <AddRecipeModal
          onClose={() => setShowAddRecipe(false)}
          onRecipeAdded={handleRecipeAdded}
        />
      )}

      <FeedbackMessage
        message={successMessage || errorMessage}
        type={errorMessage ? 'error' : 'success'}
        onClose={() => {
          setSuccessMessage('');
          setErrorMessage('');
        }}
      />

      <TabBar />
    </div >
  );
}