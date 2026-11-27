import { useState, useEffect } from 'react';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import ProfileButton from '../components/ProfileButton';
import ShoppingListItem from '../components/ShoppingListItem';
import DeleteItemModal from '../components/DeleteItemModal';

function ShoppingList() {
    const [items, setItems] = useState([]);
    const [ingredientName, setIngredientName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);
    const [error, setError] = useState('');

    const fetchItems = async () => {
        try {
            setError('');
            const data = await apiFetch('/api/shopping-list');
            setItems(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();

        if (!ingredientName.trim()) return;

        try {
            setIsAdding(true);
            setError('');

            const newItem = await apiFetch('/api/shopping-list', {
                method: 'POST',
                body: JSON.stringify({
                    ingredient_name: ingredientName.trim(),
                    quantity: quantity.trim() || null,
                }),
            });

            setItems((current) => {
                const updated = [...current, newItem];

                return updated.sort(
                    (a, b) => Number(a.is_checked) - Number(b.is_checked)
                );
            });

            setIngredientName('');
            setQuantity('');
        } catch (err) {
            setError(err.message);
        } finally {
            setIsAdding(false);
        }
    };

    const handleToggle = async (item) => {
        try {
            setError('');

            const updatedItem = await apiFetch(
                `/api/shopping-list/${item.id}`,
                {
                    method: 'PATCH',
                    body: JSON.stringify({
                        is_checked: !item.is_checked,
                    }),
                }
            );

            setItems((current) => {
                const updated = current.map((currentItem) =>
                    currentItem.id === item.id ? updatedItem : currentItem
                );

                return updated.sort(
                    (a, b) => Number(a.is_checked) - Number(b.is_checked)
                );
            });
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (item) => {
        setItemToDelete(item);
    };

    const confirmDelete = async () => {
        if (!itemToDelete) return;

        try {
            setError('');

            await apiFetch(`/api/shopping-list/${itemToDelete.id}`, {
                method: 'DELETE',
            });

            setItems((current) =>
                current.filter((item) => item.id !== itemToDelete.id)
            );

            setItemToDelete(null);
        } catch (err) {
            setError(err.message);
        }
    };

    const remainingItems = items.filter((item) => !item.is_checked);
    const completedItems = items.filter((item) => item.is_checked);

    return (
        <div className="shopping-list-page">
            <ProfileButton />

            <header className="shopping-list-header">
                <h1>Shopping List 🛒</h1>
                <p>Everything you need for your next meal.</p>
            </header>

            {/* Add ingredient form */}
            <section className="shopping-list-form">
                <h2>Add an ingredient</h2>

                <form onSubmit={handleAdd}>
                    <div className="shopping-list-form-fields">

                        <div className="shopping-list-field">
                            <label htmlFor="ingredient-name">
                                Ingredient
                            </label>
                            <input
                                id="ingredient-name"
                                type="text"
                                placeholder="e.g. Cherry tomatoes"
                                value={ingredientName}
                                onChange={(e) => setIngredientName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="shopping-list-field">
                            <label htmlFor="ingredient-quantity">
                                Quantity (optional)
                            </label>
                            <input
                                id="ingredient-quantity"
                                type="text"
                                placeholder="e.g. 200g or 2 packs"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary shopping-list-submit"
                            disabled={isAdding || !ingredientName.trim()}
                        >
                            {isAdding ? 'Adding...' : '+ Add to list'}
                        </button>

                    </div>
                </form>
            </section>

            {error && (
                <p className="shopping-list-error" role="alert">
                    {error}
                </p>
            )}

            {loading ? (
                <p>Loading your shopping list...</p>
            ) : (
                <>
                    {/* Items to buy */}
                    <section className="shopping-list-section">
                        <h2>To buy ({remainingItems.length})</h2>

                        {remainingItems.length === 0 ? (
                            <p className="shopping-list-empty">
                                Your shopping list is clear!
                            </p>
                        ) : (
                            remainingItems.map((item) => (
                                <ShoppingListItem
                                    key={item.id}
                                    item={item}
                                    onToggle={handleToggle}
                                    onDelete={handleDelete}
                                />
                            ))
                        )}
                    </section>

                    {/* Items already bought */}
                    {completedItems.length > 0 && (
                        <section className="shopping-list-section">
                            <h2>Bought ({completedItems.length})</h2>

                            {completedItems.map((item) => (
                                <ShoppingListItem
                                    key={item.id}
                                    item={item}
                                    onToggle={handleToggle}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </section>
                    )}
                </>
            )}

            <DeleteItemModal
                item={itemToDelete}
                onClose={() => setItemToDelete(null)}
                onConfirm={confirmDelete}
                listName='shopping list'
            />

            <TabBar />
        </div>
    );
}

export default ShoppingList;
