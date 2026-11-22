import { useState } from 'react';
import { apiFetch } from '../api/api';

export default function AddRecipeModal({ onClose, onRecipeAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    ingredients: '',
    instructions: '',
    cuisine: '',
    customCuisine: '',
    time_minutes: 20,
    servings: 2,
    image_url: '',
    dietary_tags: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTagToggle = (tag) => {
    const currentTags = formData.dietary_tags;
    if (currentTags.includes(tag)) {
      setFormData({ ...formData, dietary_tags: currentTags.filter(t => t !== tag) });
    } else {
      setFormData({ ...formData, dietary_tags: [...currentTags, tag] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const ingredientsArray = formData.ingredients.split('\n').map(i => i.trim()).filter(i => i !== '');
      
      const payload = {
        ...formData,
        cuisine: formData.cuisine === 'Other' ? formData.customCuisine.trim() : formData.cuisine,
        ingredients: ingredientsArray,
        time_minutes: parseInt(formData.time_minutes),
        servings: parseInt(formData.servings)
      };

      delete payload.customCuisine;

      const newRecipe = await apiFetch('/api/recipes', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      onRecipeAdded(newRecipe);
      onClose();
    } catch (err) {
      console.error("Error adding recipe:", err);
      setError(err.message || "Failed to add recipe.");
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
        width: '100%', 
        maxWidth: '400px', 
        borderRadius: '20px', 
        padding: '20px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)' }}>Add a Recipe</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
        </div>

        {error && <p style={{ color: 'var(--berry-600)', marginBottom: '10px', fontSize: '14px' }}>{error}</p>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Recipe Name</label>
            <input required 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="e.g. Creamy Tomato Pasta" 
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)', marginTop: '5px' }} />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Cuisine</label>
            <select
                name="cuisine"
                value={formData.cuisine}
                onChange={handleChange}
                style={{
                width: '100%',
                padding: '12px',
                borderRadius: '10px',
                border: '1px solid var(--oat-300)',
                marginTop: '5px',
                backgroundColor: 'white'
                }}
            >
                <option value="">Select a cuisine (optional)</option>
                <option value="British">British</option>
                <option value="Italian">Italian</option>
                <option value="Indian">Indian</option>
                <option value="Chinese">Chinese</option>
                <option value="Mexican">Mexican</option>
                <option value="Japanese">Japanese</option>
                <option value="Thai">Thai</option>
                <option value="Mediterranean">Mediterranean</option>
                <option value="Moroccan">Moroccan</option>
                <option value="Other">Other</option>
            </select>
            </div>

            {formData.cuisine === 'Other' && (
                <div>
                    <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Enter Cuisine (optional)</label>
                    <input
                    name="customCuisine"
                    value={formData.customCuisine}
                    onChange={handleChange}
                    placeholder="e.g. Korean, Lebanese, Ethiopian"
                    style={{width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)', marginTop: '5px'}} />
                </div>
            )}

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Ingredients (one per line)</label>
            <textarea required 
            name="ingredients" 
            value={formData.ingredients} 
            onChange={handleChange} 
            placeholder="Pasta
Tomatoes
Garlic
Cheese"
            rows="4"
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)', marginTop: '5px' }} />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Instructions</label>
            <textarea required 
            name="instructions" 
            value={formData.instructions} 
            onChange={handleChange} 
            placeholder="1. Boil pasta... 2. Fry garlic..." 
            rows="4" 
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)', marginTop: '5px', fontFamily: 'var(--font-body)' }} />
          </div>

          <div><label style={{ fontSize: '12px', fontWeight: 'bold' }}>Recipe Image URL (optional)</label>
          <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="Paste an image URL (optional)"
                style={{
                width: '100%',
                padding: '12px',
                borderRadius: '10px',
                border: '1px solid var(--oat-300)',
                marginTop: '5px'
                }}
            />
            <p style={{ fontSize: '11px', color: 'var(--aubergine-700)', marginTop: '5px' }}>
                Add a photo URL or leave blank to use the default image.
            </p>
            </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Time (mins)</label>
              <input required 
              type="number" 
              name="time_minutes" 
              value={formData.time_minutes} 
              onChange={handleChange} 
              style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)', marginTop: '5px' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Servings</label>
              <input required 
              type="number" 
              name="servings" 
              value={formData.servings} 
              onChange={handleChange} 
              style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)', marginTop: '5px' }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Dietary Tags</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '5px' }}>
              {['halal', 'vegetarian', 'vegan', 'gluten-free', 'high-protein'].map(tag => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  style={{
                    padding: '6px 12px', borderRadius: '20px', fontSize: '12px', cursor: 'pointer',
                    border: '1px solid var(--aubergine-900)',
                    backgroundColor: formData.dietary_tags.includes(tag) ? 'var(--aubergine-900)' : 'transparent',
                    color: formData.dietary_tags.includes(tag) ? 'white' : 'var(--aubergine-900)'
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '10px' }}>
            {loading ? 'Saving...' : 'Save Recipe'}
          </button>
        </form>
      </div>
    </div>
  );
}