import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toggleFavourite, apiFetch } from '../api/api';

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const [isFavourited, setIsFavourited] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function checkFavourite() {
      try {
        const favourites = await apiFetch('/api/interactions/favourites');

        const isFav = favourites.some(fav => fav.id === recipe.id);
        setIsFavourited(isFav);
      } catch (err) {
        console.error("Error checking favourite status:", err);
      }
    }
    checkFavourite();
  }, [recipe.id]);

  const handleHeartClick = async (e) => {
    e.stopPropagation();
    if (loading) return;

    setLoading(true);
    try {
      const res = await toggleFavourite(recipe.id);
      setIsFavourited(res.favourited);
    } catch (err) {
      console.error("Error toggling favourite:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card"
      onClick={() => navigate(`/recipe/${recipe.id}`)}
      style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', cursor: 'pointer', position: 'relative' }}
    >
      <button
        onClick={handleHeartClick}
        disabled={loading}
        aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
        aria-pressed={isFavourited}
        style={{
          position: 'absolute', top: '10px', right: '10px', zIndex: 10,
          width: '32px', height: '32px', borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center',
          fontSize: '16px', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
          opacity: loading ? 0.5 : 1
        }}
      >
        {isFavourited ? '❤️' : '🤍'}
      </button>

      {recipe.image_url && (
        <img
          src={recipe.image_url}
          alt={recipe.name}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
          style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
      )}

      <div style={{ padding: '12px', paddingRight: '30px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '4px', lineHeight: '1.2' }}>
          {recipe.name}
        </h3>
        <p style={{ fontSize: '12px', color: 'var(--aubergine-700)', marginBottom: '8px' }}>
          {recipe.time_minutes} min, {recipe.servings} servings
        </p>

        {recipe.matchCount !== undefined && (
          <>
            <span
              style={{
                display: 'inline-block', fontSize: '11px', fontWeight: 'bold',
                padding: '5px 8px', borderRadius: '12px', marginTop: '4px',
                backgroundColor:
                  recipe.matchCount === recipe.totalSelectedIngredients
                    ? '#d9ead3'
                    : '#fce8d5',
                color: '#49352a'
              }}
            >
              {recipe.matchCount}/{recipe.totalSelectedIngredients} ingredients matched
            </span>

            {Array.isArray(recipe.matchedIngredients) && (
              <p style={{
                fontSize: '11px', color: 'var(--aubergine-700)', marginTop: '5px', marginBottom: 0
              }}>
                Matched: {recipe.matchedIngredients.join(', ')}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}