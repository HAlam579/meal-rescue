import { useState } from 'react';
import { getDefaultExpiryDate } from '../utils/dateUtils';
import '../styles/components/scanner-modal.css';

export default function ScannerModal({ onClose, onScanComplete }) {
  const [scanning, setScanning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [scannedItems, setScannedItems] = useState([]);

  const handleSimulateScan = () => {
    if (scanning || submitting) return;

    setScanning(true);

    // Simulate a 2-second AI processing time
    setTimeout(() => {
      const expiryDate = getDefaultExpiryDate();

      setScannedItems([
        { ingredient_name: 'Spinach', expiry_date: expiryDate },
        { ingredient_name: 'Chicken breast', expiry_date: expiryDate },
        { ingredient_name: 'Milk', expiry_date: expiryDate },
        { ingredient_name: 'Tomatoes', expiry_date: expiryDate },
      ]);

      setScanning(false);
    }, 2000);
  };

  const handleItemChange = (index, field, value) => {
    setScannedItems(currentItems =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const handleRemoveItem = (index) => {
    setScannedItems(currentItems =>
      currentItems.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const handleAddItems = async () => {
    if (submitting || scannedItems.length === 0) return;

    const validItems = scannedItems.filter(
      item => item.ingredient_name.trim()
    );

    if (validItems.length === 0) return;

    setSubmitting(true);

    try {
      await onScanComplete(
        validItems.map(item => ({
          ingredient_name: item.ingredient_name.trim(),
          expiry_date: item.expiry_date || null,
        }))
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isReviewing = scannedItems.length > 0;

  return (
    <div
      className="scanner-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-title"
    >
      <div className="scanner-modal">

        <div className="scanner-header">
          <div>
            <h2 id="scanner-title" className="scanner-heading">
              Scan Receipt
            </h2>
            <p className="scanner-subheading">
              Add your shopping to your kitchen
            </p>
          </div>

          <button
            type="button"
            className="scanner-close"
            onClick={onClose}
            disabled={scanning || submitting}
            aria-label="Close scanner"
          >
            ✕
          </button>
        </div>

        <div className="scanner-progress">
          <div className={`scanner-progress-step ${!isReviewing ? 'active' : 'completed'}`}>
            <span className="scanner-progress-number">
              {!isReviewing ? '1' : '✓'}
            </span>
            Scan
          </div>

          <div className="scanner-progress-line" />

          <div className={`scanner-progress-step ${isReviewing ? 'active' : ''}`}>
            <span className="scanner-progress-number">2</span>
            Review
          </div>
        </div>

        {!scanning && !isReviewing && (
          <div>
            <div className="scanner-illustration">
              <div className="scanner-receipt-icon" aria-hidden="true">
                🧾
              </div>

              <h3>Ready to scan?</h3>

              <p>
                We'll find the ingredients on your receipt
                so you can add them to your pantry.
              </p>
            </div>

            <button
              type="button"
              className="scanner-primary-btn"
              onClick={handleSimulateScan}
            >
              📷 Simulate Receipt Scan
            </button>

            <p className="scanner-subheading" style={{ marginTop: '12px' }}>
              Demo feature: sample ingredients will be added for you to review.
            </p>
          </div>
        )}

        {scanning && (
          <div className="scanner-loading">
            <div className="scanner-loading-icon" aria-hidden="true">
              ⏳
            </div>

            <p role="status">Reading your receipt...</p>
            <span className="scanner-subheading">
              Finding ingredients for your pantry
            </span>
          </div>
        )}

        {isReviewing && (
          <div>
            <div className="scanner-review-heading">
              <h3>Review your ingredients</h3>
              <p>
                Found {scannedItems.length} item(s). Edit names or expiry
                dates, or remove anything you don't need.
              </p>
            </div>

            <div className="scanner-items">
              {scannedItems.map((item, index) => (
                <div className="scanner-item" key={index}>
                  <div className="scanner-item-header">
                    <span className="scanner-item-number">
                      INGREDIENT {index + 1}
                    </span>

                    <button
                      type="button"
                      className="scanner-remove"
                      onClick={() => handleRemoveItem(index)}
                      disabled={submitting}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="scanner-field">
                    <label htmlFor={`scanner-name-${index}`}>
                      Ingredient name
                    </label>

                    <input
                      id={`scanner-name-${index}`}
                      type="text"
                      value={item.ingredient_name}
                      onChange={e =>
                        handleItemChange(index, 'ingredient_name', e.target.value)
                      }
                      disabled={submitting}
                    />
                  </div>

                  <div className="scanner-field">
                    <label htmlFor={`scanner-date-${index}`}>
                      Expiry date
                    </label>

                    <input
                      id={`scanner-date-${index}`}
                      type="date"
                      value={item.expiry_date}
                      onChange={e =>
                        handleItemChange(
                          index,
                          'expiry_date',
                          e.target.value
                        )
                      }
                      disabled={submitting}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button type="button"
              className="scanner-primary-btn"
              onClick={handleAddItems}
              disabled={submitting || scannedItems.length === 0}
            >
              {submitting
                ? 'Adding items...'
                : `Add ${scannedItems.length} item(s) to my kitchen`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
