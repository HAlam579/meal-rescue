import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import '../styles/pages/pantry.css';
import AddIngredientForm from '../components/AddIngredientForm';
import DeleteItemModal from '../components/DeleteItemModal';
import EditPantryItemModal from '../components/EditPantryItemModal';
import ScannerModal from '../components/ScannerModal';
import ProfileButton from '../components/ProfileButton';
import { getIngredientEmoji } from '../utils/ingredientEmoji';
import { getDaysUntilExpiry, formatDate, getExpiryStatus, getExpiryMessage } from '../utils/dateUtils';

export default function Pantry() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAdding, setIsAdding] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const ingredientsSectionRef = useRef(null);

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function fetchPantry() {
    try {
      const data = await apiFetch('/api/pantry');
      setItems(data);
    } catch (err) {
      console.error("Error fetching pantry:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPantry();
  }, []);

  const handleAddItem = async ({ ingredient_name, expiry_date }) => {
    setIsAdding(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await apiFetch('/api/pantry', {
        method: 'POST',
        body: JSON.stringify({ ingredient_name, expiry_date })
      });

      setSuccessMessage(`${ingredient_name} added to your pantry!`);

      await fetchPantry();

      setTimeout(() => setSuccessMessage(''), 3000);
      return true;
    } catch (err) {
      console.error("Error adding item:", err);
      setErrorMessage('Failed to add item. Please try again.');
      return false;
    } finally {
      setIsAdding(false);
    }
  };

  const handleScanComplete = async (scannedItems) => {
    setIsAdding(true);
    setSuccessMessage('');
    setErrorMessage('');

    let addedCount = 0;

    try {
      for (const item of scannedItems) {
        await apiFetch('/api/pantry', {
          method: 'POST',
          body: JSON.stringify({
            ingredient_name: item.ingredient_name,
            expiry_date: item.expiry_date
          })
        });

        addedCount++;
      }

      await fetchPantry();

      setShowScanner(false);

      setScanResult({
        type: 'success',
        title: 'Ingredients added!',
        message: `${addedCount} ${addedCount === 1 ? 'ingredient has' : 'ingredients have'} been successfully added to My Pantry.`
      });

    } catch (err) {
      console.error('Error adding scanned items:', err);

      setShowScanner(false);

      setScanResult({
        type: 'error',
        title: 'Something went wrong',
        message: addedCount > 0
          ? `${addedCount} of ${scannedItems.length} ingredients were added. Some could not be saved.`
          : 'We could not add your ingredients. Please try again.'
      });

    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteItem = async (id) => {
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await apiFetch(`/api/pantry/${id}`, {
        method: 'DELETE'
      });

      setItems((currentItems) =>
        currentItems.filter((item) => item.id !== id)
      );

      setSuccessMessage('Item removed successfully!');
      setItemToDelete(null);
      setTimeout(() => setSuccessMessage(''), 3000);

    } catch (err) {
      console.error('Error deleting pantry item:', err);
      setErrorMessage('Failed to delete item. Please try again.');
      setItemToDelete(null);
    }
  }

  const handleEditItem = async ({ id, ingredient_name, expiry_date }) => {
    setIsEditing(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await apiFetch(`/api/pantry/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ ingredient_name, expiry_date })
      });

      await fetchPantry();

      setItemToEdit(null);
      setSuccessMessage(`${ingredient_name} updated successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);

    } catch (err) {
      console.error('Error updating pantry item:', err);
      setErrorMessage('Failed to update item. Please try again.');

    } finally {
      setIsEditing(false);
    }
  };

  const groups = [
    { key: 'useSoon', title: '⚠️ Use Soon' },
    { key: 'fresh', title: '✅ Fresh' },
    { key: 'noDate', title: '📅 No Date' },
    { key: 'expired', title: '❌ Expired' }
  ].map((group) => ({
    ...group,
    items: items.filter((item) => getExpiryStatus(item.expiry_date) === group.key)
  }));

  if (loading) return <p className="pantry-loading">Loading pantry...</p>;

  return (
    <div className="pantry-page">

      <div className="pantry-header">
        <h1 className="pantry-title">My Pantry</h1>
        <ProfileButton />
      </div>

      <div
        className="card pantry-fridge-link"
        onClick={() => navigate('/fridge')}
      >
        <div>
          <h3 className="pantry-fridge-link-title">What can I cook?</h3>
          <p className="pantry-fridge-link-description">
            Use the Fridge Matcher to find recipes
          </p>
        </div>
        <span className="pantry-fridge-link-icon">➡️</span>
      </div>

      {successMessage && (
        <p className="pantry-success-message" role="status">
          ✓ {successMessage}
        </p>
      )}

      {errorMessage && (
        <p className="pantry-error-message" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="card pantry-add-card">
        <div className="pantry-add-header">
          <h3 className="pantry-section-title">Add new item</h3>

          <button type='button'
            onClick={() => setShowScanner(true)}
            title="Scan a receipt"
            aria-label="Scan a receipt"
            className="pantry-camera-btn"
          >
            📷
          </button>
        </div>

        <AddIngredientForm
          onAdd={handleAddItem}
          isAdding={isAdding}
        />
      </div>

      <h2
        ref={ingredientsSectionRef}
        className="pantry-ingredients-title"
      >
        Your Ingredients
      </h2>

      {items.length === 0 ? (
        <p className="pantry-empty-message">
          Your pantry is empty. Add something above!</p>

      ) : (

        <div className="pantry-groups">
          {groups.map((group) => (
            group.items.length > 0 && (
              <section key={group.key}>
                <h3 className="pantry-group-title">
                  {group.title} ({group.items.length})
                </h3>

                <div className="pantry-group-items">

                  {group.items.map((item) => {
                    const hasExpiryDate = Boolean(item.expiry_date);
                    const formattedExpiryDate = formatDate(item.expiry_date);
                    const diffDays = getDaysUntilExpiry(item.expiry_date);

                    return (
                      <div
                        key={item.id}
                        className="card pantry-item-card"
                      >
                        <div className="pantry-item-info">
                          <span className="pantry-item-emoji">
                            {getIngredientEmoji(item.ingredient_name)}
                          </span>

                          <div className="pantry-item-details">
                            <p className="pantry-item-name">
                              {item.ingredient_name}
                            </p>

                            <p className="pantry-item-date">
                              {hasExpiryDate
                                ? `Expiry date: ${formattedExpiryDate}`
                                : 'No expiry date'}
                            </p>

                            {hasExpiryDate && (
                              <p className="pantry-item-date">
                                {getExpiryMessage(diffDays)}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="pantry-item-actions">
                          {!hasExpiryDate ? (
                            <span className="tag-fresh">No date</span>
                          ) : diffDays < 0 ? (
                            <span className="tag-expired">Expired</span>
                          ) : diffDays <= 2 ? (
                            <span className="tag-use-soon">⚠️ Use soon</span>
                          ) : (
                            <span className="tag-fresh">✅ Fresh</span>
                          )}

                          <button
                            type="button"
                            onClick={() => setItemToEdit(item)}
                            title={`Edit ${item.ingredient_name}`}
                            aria-label={`Edit ${item.ingredient_name}`}
                            className="pantry-edit-btn"
                          >
                            ✏️
                          </button>

                          <button
                            type="button"
                            onClick={() => setItemToDelete(item)}
                            title="Remove from pantry"
                            aria-label={`Remove ${item.ingredient_name} from pantry`}
                            className="pantry-delete-btn"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )
          ))}
        </div>
      )}

      <DeleteItemModal
        item={itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => handleDeleteItem(itemToDelete.id)}
      />

      <EditPantryItemModal
        item={itemToEdit}
        onClose={() => setItemToEdit(null)}
        onSave={handleEditItem}
        isSaving={isEditing}
      />

      {
        showScanner && (
          <ScannerModal
            onClose={() => setShowScanner(false)}
            onScanComplete={handleScanComplete}
          />
        )
      }

      {scanResult && (
        <div
          className="scan-result-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scan-result-title"
        >
          <div className="scan-result-modal">
            <div className={`scan-result-icon ${scanResult.type}`}>
              {scanResult.type === 'success' ? '✓' : '!'}
            </div>

            <h2 id="scan-result-title">{scanResult.title}</h2>
            <p>{scanResult.message}</p>

            {scanResult.type === 'success' && (
              <button
                type="button"
                className="scanner-primary-btn"
                onClick={() => {
                  setScanResult(null);
                  ingredientsSectionRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }}
              >
                View my ingredients
              </button>
            )}

            <button
              type="button"
              className="scan-result-close"
              onClick={() => setScanResult(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <TabBar />
    </div >
  );
}
