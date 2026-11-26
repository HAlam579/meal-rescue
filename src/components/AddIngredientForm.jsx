import { useState } from 'react';

export default function AddIngredientForm({
    onAdd,
    isAdding = false,
    buttonLabel = 'Add to Pantry',
    compact = false
}) {
    const [ingredientName, setIngredientName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const name = ingredientName.trim();

        if (!name) return;

        const success = await onAdd({
            ingredient_name: name,
            expiry_date: expiryDate || null
        });

        if (success !== false) {
            setIngredientName('');
            setExpiryDate('');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
            }}
        >
            <input
                type="text"
                placeholder="Item name (e.g. Milk)"
                value={ingredientName}
                onChange={(e) => setIngredientName(e.target.value)}
                required
                style={{
                    padding: compact ? '16px' : '12px',
                    borderRadius: compact ? '15px' : '10px',
                    border: '1px solid var(--oat-300)',
                    backgroundColor: compact ? 'var(--oat-50)' : undefined,
                    fontSize: compact ? '16px' : '14px',
                    outline: 'none',
                    color: 'var(--aubergine-900)'
                }}
            />

            <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                aria-label="Ingredient expiry date (optional)"
                style={{
                    padding: compact ? '16px' : '12px',
                    borderRadius: compact ? '15px' : '10px',
                    border: '1px solid var(--oat-300)',
                    backgroundColor: compact ? 'var(--oat-50)' : undefined,
                    fontSize: compact ? '16px' : '14px',
                    outline: 'none',
                    color: 'var(--aubergine-900)'
                }}
            />

            <button
                type="submit"
                disabled={isAdding || !ingredientName.trim()}
                className="btn-primary"
                style={{
                    marginTop: '5px',
                    opacity: isAdding || !ingredientName.trim() ? 0.6 : 1,
                    cursor: isAdding || !ingredientName.trim() ? 'not-allowed' : 'pointer',
                    ...(compact ? {
                        padding: '0 20px',
                        borderRadius: '15px',
                        fontSize: '22px'
                    } : {})
                }}
            >
                {isAdding ? 'Adding...' : buttonLabel}
            </button>
        </form>
    );
}
