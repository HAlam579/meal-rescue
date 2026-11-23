import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good morning,';
  if (hour < 17) return 'Good afternoon,';
  return 'Good evening,';
}

function getIngredientEmoji(name) {
  const ingredient = name.toLowerCase();

  if (ingredient.includes('milk')) return '🥛';
  if (ingredient.includes('spinach')) return '🥬';
  if (ingredient.includes('chicken')) return '🍗';
  if (ingredient.includes('egg')) return '🥚';
  if (ingredient.includes('cheese')) return '🧀';
  if (ingredient.includes('bread')) return '🍞';
  if (ingredient.includes('tomato')) return '🍅';
  if (ingredient.includes('carrot')) return '🥕';
  if (ingredient.includes('apple')) return '🍎';
  if (ingredient.includes('banana')) return '🍌';
  if (ingredient.includes('potato')) return '🥔';
  if (ingredient.includes('fish')) return '🐟';

  return '🍎';
}

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getDaysUntilExpiry(expiryDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(expiryDate + 'T00:00:00');
  const diffTime = expiry - today;

  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

function getExpiryMessage(days) {
  if (days < 0) return 'Expired';
  if (days === 0) return 'Expires today';
  if (days === 1) return 'Expires tomorrow';

  return `Expires in ${days} days`;
}


export default function Home() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('there');
  const [userAvatar, setUserAvatar] = useState('🍳');
  const [expiringItems, setExpiringItems] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [quickAddItem, setQuickAddItem] = useState('');
  const [quickAddDate, setQuickAddDate] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isQuickAdding, setIsQuickAdding] = useState(false);


  const handleQuickAdd = async (e) => {
    e.preventDefault();
    const ingredientName = quickAddItem.trim();
    const expiryDate = quickAddDate;

    if (!ingredientName || !expiryDate) {
      setErrorMessage('Please enter an ingredient and expiry date');
      return;
    }

    setIsQuickAdding(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await apiFetch('/api/pantry', {
        method: 'POST',
        body: JSON.stringify({
          ingredient_name: ingredientName, expiry_date: expiryDate
        })
      });

      // Refresh expiring items
      const pantryData = await apiFetch('/api/pantry/eat-me-first');
      setExpiringItems(pantryData.expiring_items || []);

      // Clear input
      setQuickAddItem('');
      setQuickAddDate('');

      setSuccessMessage(`${ingredientName} added to your pantry!`);
      setTimeout(() => setSuccessMessage(''), 3000)

    } catch (err) {
      console.error('Error quick adding:', err);
      setErrorMessage('Failed to add item. Please try again.');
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
            .select('display_name, avatar_emoji')
            .eq('id', user.id)
            .maybeSingle();

          if (error) console.error("Error fetching profile:", error);

          if (profile) {
            if (profile.display_name) setUserName(profile.display_name);
            if (profile.avatar_emoji) setUserAvatar(profile.avatar_emoji);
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

        <button
          onClick={() => navigate('/profile')}
          aria-label="View your profile"
          style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '3px', background: 'none', border: 'none',
            cursor: 'pointer', padding: '4px'
          }}>

          <div style={{
            width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--aubergine-100)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            fontSize: '25px', border: '2px solid var(--aubergine-900)'
          }}>
            {userAvatar}

          </div>

          <span style={{
            fontSize: '12px',
            fontWeight: 'bold',
            color: 'var(--aubergine-900)'
          }}>
            Profile
          </span>
        </button>

      </div>

      {/* Main Title */}
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '46px', color: 'var(--aubergine-900)', textAlign: 'center', marginBottom: '30px', lineHeight: '1.1' }}>
        What do you want to cook today?
      </h1>

      {/* Add Ingredient Input */}
      <div style={{ marginBottom: '30px' }}>
        <p style={{ fontWeight: 'bold', marginBottom: '10px', fontSize: '14px' }}>Add to your kitchen</p>

        <form
          onSubmit={handleQuickAdd}
          style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '600px' }}
        >
          <input
            type="text"
            placeholder="Add an ingredient"
            value={quickAddItem}
            onChange={(e) => setQuickAddItem(e.target.value)}
            required
            style={{ padding: '16px', borderRadius: '15px', border: '1px solid var(--oat-300)', backgroundColor: 'var(--oat-50)', fontSize: '16px', outline: 'none', color: 'var(--aubergine-900)' }}
          />

          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="date"
              value={quickAddDate}
              onChange={(e) => setQuickAddDate(e.target.value)}
              min={getTodayDate()}
              required
              aria-label="Ingredient expiry date"
              style={{
                flex: 1,
                minWidth: 0,
                padding: '16px',
                borderRadius: '15px',
                border: '1px solid var(--oat-300)',
                backgroundColor: 'var(--oat-50)',
                fontSize: '16px',
                outline: 'none',
                color: 'var(--aubergine-900)'
              }}
            />

            <button
              type='submit'
              disabled={isQuickAdding}
              style={{
                padding: '0 20px', borderRadius: '15px', backgroundColor: 'var(--terracotta-700)', color: 'white',
                border: '2px solid var(--aubergine-900)', fontWeight: 'bold', fontSize: '22px',
                cursor: isQuickAdding ? 'not-allowed' : 'pointer',
                opacity: isQuickAdding ? 0.6 : 1
              }}
            >
              {isQuickAdding ? '...' : '+'}
            </button>
          </div>
        </form>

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
          <span style={{ color: 'var(--terracotta-500)', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>See all</span>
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