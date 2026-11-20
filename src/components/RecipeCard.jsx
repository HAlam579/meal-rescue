export default function RecipeCard({ recipe }) {
  return (
    <div className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <img 
        src={recipe.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'} 
        alt={recipe.name} 
        style={{ width: '100%', height: '120px', objectFit: 'cover' }} 
      />
      <div style={{ padding: '12px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '4px', lineHeight: '1.2' }}>{recipe.name}</h3>
        <p style={{ fontSize: '12px', color: 'var(--aubergine-700)', marginBottom: '8px' }}>
          {recipe.time_minutes} min, {recipe.servings} servings
        </p>
        
        {/* If it uses expiring items, show the tag */}
        {recipe.isExpiringSoon && (
          <span className="tag-use-soon">⚠️ Use soon</span>
        )}
      </div>
    </div>
  );
}