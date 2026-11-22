
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/api';
import TabBar from '../components/TabBar';

export default function Pantry() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [newItemName, setNewItemName] = useState('');
  const [newItemDate, setNewItemDate] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState('');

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

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName || !newItemDate) return;

    setIsAdding(true);
    setMessage('');

    try {
      await apiFetch('/api/pantry', {
        method: 'POST',
        body: JSON.stringify({ ingredient_name: newItemName, expiry_date: newItemDate })
      });
      
      setMessage('Item added successfully!');
      setNewItemName('');
      setNewItemDate('');
      fetchPantry();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error("Error adding item:", err);
      setMessage('Failed to add item.');
    } finally {
      setIsAdding(false);
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading pantry...</p>;

  return (
    <div style={{ padding: '20px', paddingBottom: '100px', minHeight: '100vh', backgroundColor: 'var(--oat-100)' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px' }}>My Pantry</h1>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>✕</button>
      </div>

      <div className="card" onClick={() => navigate('/fridge')} style={{ marginBottom: '20px', backgroundColor: 'var(--aubergine-100)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', margin: 0}}>What can I cook?</h3> 
          <p style={{ fontSize: '12px', margin: 0, color: 'var(--aubergine-700)'}}>Use the Fridge Matcher to find recipes</p>
        </div>
        <span style={{ fontSize: '20px' }}>➡️</span>
      </div>

      {message && <p style={{ color: message.includes('Failed') ? 'var(--berry-600)' : 'var(--olive-600)', fontWeight: 'bold', marginBottom: '15px' }}>{message}</p>}

      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', marginBottom: '15px' }}>Add new item</h3>
        <form onSubmit={handleAddItem} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Item name (e.g. Milk)" 
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            required
            style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)' }}
          />
          <input 
            type="date" 
            value={newItemDate}
            onChange={(e) => setNewItemDate(e.target.value)}
            required
            style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--oat-300)' }}
          />
          <button type="submit" className="btn-primary" disabled={isAdding} style={{ marginTop: '5px' }}>
            {isAdding ? 'Adding...' : 'Add to Pantry'}
          </button>
        </form>
      </div>

      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', marginBottom: '15px' }}>Your Ingredients</h2>
      
      {items.length === 0 ? (
        <p style={{ color: 'var(--aubergine-700)' }}>Your pantry is empty. Add something above!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {items.map((item, idx) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const expiry = new Date(item.expiry_date + 'T00:00:00');
            const diffDays = Math.round((expiry - today) / (1000 * 60 * 60 * 24));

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
                <div key={item.id || idx} className="card" style={{ padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <span style={{ fontSize: '24px' }}>{getEmoji(item.ingredient_name)}</span>
                        <div>
                            <p style={{ fontWeight: 'bold', margin: 0, textTransform: 'capitalize' }}>{item.ingredient_name}</p>
                            <p style={{ fontSize: '12px', color: 'var(--aubergine-700)', margin: 0 }}>
                                {diffDays < 0 ? `Expired` : diffDays === 0 ? 'Expires today' : diffDays === 1 ? 'Expires tomorrow' : `Expires in ${diffDays} day(s)`}
                            </p>
                        </div>
                    </div>

                    {diffDays < 0 ? (
                        <span className="tag-expired">Expired</span>
                    ) : diffDays <= 2 ? (
                        <span className="tag-use-soon">⚠️ Use soon</span>
                    ) : (
                        <span className="tag-fresh">✅ Fresh</span>
                    )}
                </div>
            );
          })}
        </div>
      )}

      <TabBar />
    </div>
  );
}
