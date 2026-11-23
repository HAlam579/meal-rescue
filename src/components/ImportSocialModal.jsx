import { useState } from 'react';
import { apiFetch } from '../api/api';

export default function ImportSocialModal({ onClose, onRecipeImported }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImport = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Call the mock backend endpoint
      const response = await apiFetch('/api/recipes/import-social', {
        method: 'POST',
        body: JSON.stringify({ url })
      });

      onRecipeImported(response.recipe); 
      onClose();
    } catch (err) {
      console.error("Error importing recipe:", err);
      setError(err.message || "Failed to import recipe. Please check the URL.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(58, 29, 74, 0.8)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
      padding: '20px'
    }}>
      <div style={{ 
        backgroundColor: 'var(--oat-50)', 
        width: '100%', maxWidth: '400px', 
        borderRadius: '20px', padding: '25px', textAlign: 'center' 
      }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px' }}>Import Recipe</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--aubergine-700)', marginBottom: '20px' }}>
          Paste a TikTok or Instagram link, and our AI will extract the recipe for you.
        </p>

        {error && <p style={{ color: 'var(--berry-600)', marginBottom: '10px', fontSize: '14px', fontWeight: 'bold' }}>{error}</p>}

        {!loading ? (
          <form onSubmit={handleImport} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="url" 
              placeholder="https://tiktok.com/@foodie/video/..." 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              style={{ width: '100%', padding: '15px', borderRadius: '10px', border: '1px solid var(--oat-300)', fontSize: '14px' }}
            />
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              Import Recipe
            </button>
          </form>
        ) : (
          <div style={{ padding: '30px 0' }}>
            <div style={{ fontSize: '40px', marginBottom: '15px', animation: 'spin 2s linear infinite' }}>⏳</div>
            <p style={{ fontWeight: 'bold' }}>Extracting recipe...</p>
            <p style={{ fontSize: '12px', color: 'var(--aubergine-700)' }}>This takes a few seconds.</p>
          </div>
        )}

      </div>
    </div>
  );
}