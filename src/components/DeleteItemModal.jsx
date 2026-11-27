export default function DeleteItemModal({ item, onClose, onConfirm, listName = 'pantry' }) {
  if (!item) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '350px',
          padding: '25px',
          textAlign: 'center',
          backgroundColor: 'var(--oat-100)'
        }}
      >
        <span style={{ fontSize: '35px' }}>🗑️</span>

        <h3 style={{
          fontFamily: 'var(--font-heading)',
          margin: '15px 0 10px'
        }}>
          Remove ingredient?
        </h3>

        <p style={{
          color: 'var(--aubergine-700)',
          fontSize: '14px',
          marginBottom: '25px'
        }}>
          Are you sure you want to remove{' '}
          <strong>{item.ingredient_name}</strong> from your {listName}?
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '10px',
              border: '1px solid var(--oat-300)',
              backgroundColor: 'white',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: 'var(--terracotta-700)',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Yes, remove
          </button>
        </div>
      </div>
    </div>
  );
}
