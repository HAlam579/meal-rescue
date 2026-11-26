import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';
import AddIngredientForm from '../components/AddIngredientForm';
import DeleteItemModal from '../components/DeleteItemModal';
import ScannerModal from '../components/ScannerModal';
import ProfileButton from '../components/ProfileButton';

export default function Pantry() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAdding, setIsAdding] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showScanner, setShowScanner] = useState(false);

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
        const defaultExpiry = new Date();
        defaultExpiry.setDate(defaultExpiry.getDate() + 5);

        const year = defaultExpiry.getFullYear();
        const month = String(defaultExpiry.getMonth() + 1).padStart(2, '0');
        const day = String(defaultExpiry.getDate()).padStart(2, '0');

        const dateString = `${year}-${month}-${day}`;

        await apiFetch('/api/pantry', {
          method: 'POST',
          body: JSON.stringify({
            ingredient_name: item,
            expiry_date: dateString
          })
        });

        addedCount++;
      }

      await fetchPantry();

      setSuccessMessage(
        `${addedCount} scanned items added to your pantry!`
      );

      setShowScanner(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error adding scanned items:', err);

      setErrorMessage(
        addedCount > 0
          ? `${addedCount} of ${scannedItems.length} items were added. Some items could not be saved.`
          : 'Failed to add scanned items. Please try again.'
      );

      setShowScanner(false);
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

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getExpiryStatus = (item) => {
    if (!item.expiry_date) return 'noDate';

    const expiry = new Date(item.expiry_date + 'T00:00:00');
    const diffDays = Math.round((expiry - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'expired';
    if (diffDays <= 2) return 'useSoon';
    return 'fresh';
  };

  const groups = [
    { key: 'useSoon', title: '⚠️ Use Soon' },
    { key: 'fresh', title: '✅ Fresh' },
    { key: 'noDate', title: '📅 No Date' },
    { key: 'expired', title: '❌ Expired' }
  ].map((group) => ({
    ...group,
    items: items.filter((item) => getExpiryStatus(item) === group.key)
  }));

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading pantry...</p>;

  return (
    <div style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto', width: '100%', minHeight: '100vh', backgroundColor: 'var(--oat-100)' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px' }}>My Pantry</h1>
        <ProfileButton />
      </div>

      <div className="card" onClick={() => navigate('/fridge')} style={{ marginBottom: '20px', backgroundColor: 'var(--aubergine-100)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', margin: 0 }}>What can I cook?</h3>
          <p style={{ fontSize: '12px', margin: 0, color: 'var(--aubergine-700)' }}>Use the Fridge Matcher to find recipes</p>
        </div>
        <span style={{ fontSize: '20px' }}>➡️</span>
      </div>

      {successMessage && (
        <p
          role="status"
          style={{
            color: 'var(--olive-600)', fontWeight: 'bold', fontSize: '14px', marginBottom: '15px'
          }}
        >
          ✓ {successMessage}
        </p>
      )}

      {errorMessage && (
        <p
          role="alert"
          style={{
            color: 'var(--berry-600)', fontWeight: 'bold', fontSize: '14px', marginBottom: '15px'
          }}
        >
          {errorMessage}
        </p>
      )}


      <div className="card" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>

          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', margin: 0 }}>Add new item</h3>

          <button type='button'
            onClick={() => setShowScanner(true)}
            title="Scan a receipt"
            aria-label="Scan a receipt"
            style={{
              background: 'var(--aubergine-100)', border: 'none', borderRadius: '10px',
              padding: '8px 12px', fontSize: '20px', cursor: 'pointer'
            }}>
            📷
          </button>
        </div>

        <AddIngredientForm
          onAdd={handleAddItem}
          isAdding={isAdding}
        />
      </div>

      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', marginBottom: '15px' }}>
        Your Ingredients</h2>

      {items.length === 0 ? (
        <p style={{ color: 'var(--aubergine-700)' }}>
          Your pantry is empty. Add something above!</p>

      ) : (

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {groups.map((group) => (
            group.items.length > 0 && (
              <section key={group.key}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)', fontSize: '18px', marginBottom: '10px'
                }}>
                  {group.title} ({group.items.length})
                </h3>

                <div style={{
                  display: 'flex', flexDirection: 'column', gap: '10px'
                }}>

                  {group.items.map((item) => {
                    const hasExpiryDate = Boolean(item.expiry_date);

                    const expiry = hasExpiryDate
                      ? new Date(item.expiry_date + 'T00:00:00')
                      : null;

                    const formattedExpiryDate = expiry
                      ? expiry.toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })
                      : null;

                    const diffDays = expiry
                      ? Math.round((expiry - today) / (1000 * 60 * 60 * 24))
                      : null;

                    const getEmoji = (name) => {
                      const n = name.toLowerCase();
                      if (n.includes('milk')) return '🥛';
                      if (n.includes('spinach')) return '🥬';
                      if (n.includes('chicken')) return '🍗';
                      if (n.includes('egg')) return '🥚';
                      if (n.includes('cheese')) return '🧀';
                      if (n.includes('bread')) return '🍞';
                      if (n.includes('tomato')) return '🍅';
                      return '🍎';
                    };

                    return (
                      <div
                        key={item.id}
                        className="card"
                        style={{
                          padding: '15px', display: 'flex', justifyContent: 'space-between',
                          alignItems: 'center', gap: '10px'
                        }}
                      >
                        <div style={{
                          display: 'flex', alignItems: 'center',
                          gap: '15px', minWidth: 0, flex: 1
                        }}>

                          <span style={{ fontSize: '24px' }}>
                            {getEmoji(item.ingredient_name)}
                          </span>

                          <div>
                            <p style={{
                              fontWeight: 'bold', margin: 0, textTransform: 'capitalize'
                            }}>
                              {item.ingredient_name}
                            </p>

                            <p style={{
                              fontSize: '12px', color: 'var(--aubergine-700)', margin: 0
                            }}>

                              {hasExpiryDate
                                ? `Expiry date: ${formattedExpiryDate}`
                                : 'No expiry date'}
                            </p>

                            {hasExpiryDate && (
                              <p style={{
                                fontSize: '12px', color: 'var(--aubergine-700)', margin: 0
                              }}>

                                {diffDays < 0
                                  ? 'Expired'
                                  : diffDays === 0
                                    ? 'Expires today'
                                    : diffDays === 1
                                      ? 'Expires tomorrow'
                                      : `Expires in ${diffDays} day(s)`}
                              </p>
                            )}
                          </div>
                        </div>

                        <div style={{
                          display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0
                        }}>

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
                            onClick={() => setItemToDelete(item)}
                            title="Remove from pantry"
                            aria-label={`Remove ${item.ingredient_name} from pantry`}
                            style={{
                              background: 'none', border: 'none', cursor: 'pointer',
                              fontSize: '18px', padding: '5px'
                            }}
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

      {
        showScanner && (
          <ScannerModal
            onClose={() => setShowScanner(false)}
            onScanComplete={handleScanComplete}
          />
        )
      }

      <TabBar />
    </div >
  );
}
