import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';
import ProfileButton from '../components/ProfileButton';
import AddIngredientForm from '../components/AddIngredientForm';
import { getIngredientEmoji } from '../utils/ingredientEmoji';
import { getDaysUntilExpiry, getExpiryMessage } from '../utils/dateUtils';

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
      setTimeout(() => setSuccessMessage(''), 3000)

      return true;

    } catch (err) {
      console.error('Error quick adding:', err);
      setErrorMessage('Failed to add item. Please try again.');

      return false;

    } finally {
      setIsQuickAdding(false)
    }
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

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <p style={{ color: 'var(--aubergine-700)', fontSize: '14px' }}>{getGreeting()}</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', textTransform: 'capitalize', fontSize: '24px' }}>{userName}</h2>
        </div>

        <ProfileButton />

      </div>

      {/* Main Title */}
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '46px', color: 'var(--aubergine-900)', textAlign: 'center', marginBottom: '30px', lineHeight: '1.1' }}>
        What do you want to cook today?
      </h1>

      {/* Shopping List Shortcut */}
      <button
        type="button"
        className="home-shopping-list"
        onClick={() => navigate('/shopping-list')}
      >
        <span className="home-shopping-list__icon" aria-hidden="true">
          🛒
        </span>

        <span className="home-shopping-list__text">
          <span className="home-shopping-list__title">
            Shopping List
          </span>
          <span className="home-shopping-list__description">
            Keep track of ingredients you need to buy
          </span>
        </span>

        <span className="home-shopping-list__arrow" aria-hidden="true">
          →
        </span>
      </button>

      {/* Add Ingredient Input */}
      <div style={{ marginBottom: '30px' }}>
        <p style={{ fontWeight: 'bold', marginBottom: '10px', fontSize: '14px' }}>Add to your kitchen</p>

        <AddIngredientForm
          onAdd={handleQuickAdd}
          isAdding={isQuickAdding}
          buttonLabel='+'
          compact
        />

        {successMessage && (
          <p style={{ color: 'var(--aubergine-700)', fontSize: '14px', fontWeight: 'bold', marginTop: '10px' }}>
            ✓ {successMessage}
          </p>
        )}

        {errorMessage && (
          <p role="alert"
            style={{
              color: 'var(--terracotta-700)', fontSize: '14px', marginTop: '10px'
            }}
          >
            {errorMessage}
          </p>
        )}

        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <p onClick={() => navigate('/fridge')}
            style={{ color: 'var(--terracotta-700)', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
            Or find recipes with what I have →
          </p>
        </div>
      </div>

      {/* Use Soon Section */}
      <div style={{ marginBottom: '35px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ fontSize: '18px' }}>Use soon</h3>
          <span
            onClick={() => navigate('/pantry')}
            style={{
              color: 'var(--terracotta-500)', fontSize: '14px',
              fontWeight: 'bold', cursor: 'pointer'
            }}>
            See all</span>
        </div>

        {expiringItems.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '20px', color: 'var(--aubergine-700)' }}>
            Your fridge is safe! No items expiring soon.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

            {expiringItems.map((item, idx) => {
              const days = getDaysUntilExpiry(item.expiry_date);

              return (
                <div key={item.id || idx} className="card"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px' }} >

                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>

                    {/* Ingredient Emoji */}
                    <span style={{ fontSize: '24px' }}> {getIngredientEmoji(item.ingredient_name)} </span>

                    <div>
                      {/* Ingredient Name */}
                      <p style={{ fontWeight: 'bold', margin: 0, textTransform: 'capitalize' }}>
                        {item.ingredient_name}
                      </p>

                      {/* Expiry Message */}
                      <p style={{ fontSize: '12px', color: 'var(--aubergine-700)', margin: 0 }}>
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ fontSize: '18px' }}>Cook now</h3>
          <span
            onClick={() => navigate('/recipes')}
            style={{ color: 'var(--terracotta-500)', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            See all →
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      <TabBar />
    </div>
  );
}