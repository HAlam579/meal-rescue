import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';

export default function Home() {
  const [userName, setUserName] = useState('there');
  const [userAvatar, setUserAvatar] = useState('🍳');
  const [expiringItems, setExpiringItems] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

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
        setRecipes(recipeData.slice(0, 4)); 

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
    <div style={{ padding: '20px', paddingBottom: '100px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <p style={{ color: 'var(--aubergine-700)', fontSize: '14px' }}>Good afternoon,</p>
          <h2 style={{ fontFamily: 'var(--font-heading)', textTransform: 'capitalize', fontSize: '24px' }}>{userName}</h2>
        </div>
        <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: 'var(--aubergine-100)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', border: '2px solid var(--aubergine-900)' }}>
          {userAvatar}
        </div>
      </div>

      {/* Main Title */}
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '46px', color: 'var(--aubergine-900)', textAlign: 'center', marginBottom: '30px', lineHeight: '1.1' }}>
        What do you want to cook today?
      </h1>

      {/* Add Ingredient Input */}
      <div style={{ marginBottom: '30px' }}>
        <p style={{ fontWeight: 'bold', marginBottom: '10px', fontSize: '14px' }}>Add to your kitchen</p>
        <input 
          type="text" 
          placeholder="Add your ingredients" 
          style={{ width: '100%', padding: '16px', borderRadius: '15px', border: '1px solid var(--oat-300)', backgroundColor: 'var(--oat-50)', fontSize: '16px', outline: 'none', color: 'var(--aubergine-900)' }}
        />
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
            {expiringItems.map((item, idx) => (
              <div key={idx} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontSize: '24px' }}>🥬</span>
                  <div>
                    <p style={{ fontWeight: 'bold', margin: 0, textTransform: 'capitalize' }}>{item.ingredient_name}</p>
                    <p style={{ fontSize: '12px', color: 'var(--aubergine-700)', margin: 0 }}>Expires {item.expiry_date}</p>
                  </div>
                </div>
                <span className="tag-use-soon">⚠️ Use soon</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cook Now Section */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ fontSize: '18px' }}>Cook now</h3>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      <TabBar />
    </div>
  );
}