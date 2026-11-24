import { useState, useEffect } from 'react';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import RecipeCard from '../components/RecipeCard';
import ProfileButton from '../components/ProfileButton';

export default function Saved() {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFavourites() {
      try {
        const data = await apiFetch('/api/interactions/favourites');
        setFavourites(data);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchFavourites();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading saved recipes...</p>;

  return (
    <div style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto', width: '100%', minHeight: '100vh', backgroundColor: 'var(--oat-100)' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px' }}>Saved Recipes</h1>
        <ProfileButton />
      </div>

      {favourites.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px', marginTop: '20px' }}>
          <p style={{ fontSize: '30px', marginBottom: '10px' }}>💔</p>
          <p style={{ fontWeight: 'bold' }}>No saved recipes yet</p>
          <p style={{ fontSize: '14px', color: 'var(--aubergine-700)' }}>Tap the heart on any recipe to save it here.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          {favourites.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      <TabBar />
    </div>
  );
}