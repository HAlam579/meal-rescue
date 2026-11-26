
import { getIngredientEmoji } from '../utils/ingredientEmoji';

export default function ShoppingListItem({ item, onToggle, onDelete }) {
    const handleToggle = () => {
        onToggle(item);
    };

    const handleDelete = () => {
        onDelete(item.id);
    };

    return (
        <div className={`shopping-list-item ${item.is_checked ? 'is-checked' : ''}`}>

            <label className="shopping-list-item__details">
                <input
                    type="checkbox"
                    checked={item.is_checked}
                    onChange={handleToggle}
                    aria-label={`Mark ${item.ingredient_name} as ${item.is_checked ? 'not bought' : 'bought'
                        }`}
                />

                <span className="shopping-list-item__emoji" aria-hidden="true">
                    {getIngredientEmoji(item.ingredient_name)}
                </span>

                <span className="shopping-list-item__text">
                    <span className="shopping-list-item__name">
                        {item.ingredient_name}
                    </span>

                    {item.quantity && (
                        <span className="shopping-list-item__quantity">
                            {item.quantity}
                        </span>
                    )}
                </span>
            </label>

            <button
                type="button"
                className="shopping-list-item__delete"
                onClick={handleDelete}
                aria-label={`Remove ${item.ingredient_name} from shopping list`}
                title="Remove item"
            >
                🗑️
            </button>
        </div>
    );
}
