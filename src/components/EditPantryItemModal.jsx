import { useState, useEffect } from 'react';
import '../styles/components/edit-pantry-item-modal.css';

export default function EditPantryItemModal({ item, onClose, onSave, isSaving }) {
    const [ingredientName, setIngredientName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');

    useEffect(() => {
        if (item) {
            setIngredientName(item.ingredient_name || '');
            setExpiryDate(item.expiry_date || '');
        }
    }, [item]);

    if (!item) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave({
            id: item.id,
            ingredient_name: ingredientName.trim(),
            expiry_date: expiryDate || null
        });
    };

    return (
        <div className="edit-pantry-overlay">
            <div
                className="edit-pantry-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-pantry-title"
            >
                <h2 id="edit-pantry-title">Edit ingredient</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="edit-ingredient-name">
                        Ingredient name
                    </label>

                    <input
                        id="edit-ingredient-name"
                        type="text"
                        value={ingredientName}
                        onChange={(e) => setIngredientName(e.target.value)}
                        required
                    />

                    <label htmlFor="edit-expiry-date">
                        Expiry date
                    </label>

                    <input
                        id="edit-expiry-date"
                        type="date"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                    />

                    <div className="edit-pantry-actions">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSaving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSaving || !ingredientName.trim()}
                        >
                            {isSaving ? 'Saving...' : 'Save changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
