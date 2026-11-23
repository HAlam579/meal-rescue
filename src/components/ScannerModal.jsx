import { useState } from 'react';

export default function ScannerModal({ onClose, onScanComplete }) {
  const [scanning, setScanning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [scannedItems, setScannedItems] = useState([]);

  const handleSimulateScan = () => {
    if (scanning || submitting) return;

    setScanning(true);
    
    // Simulate a 2-second AI processing time
    setTimeout(() => {
      setScannedItems(['Spinach', 'Chicken breast', 'Milk', 'Tomatoes']);
      setScanning(false);
    }, 2000);
  };

  const handleAddItems = async () => {
    if (submitting || scannedItems.length === 0) return;

    setSubmitting(true);

    try {
      await onScanComplete(scannedItems);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div 
    role="dialog"
    aria-modal="true"
    aria-labelledby="scanner-title"
    style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(58, 29, 74, 0.8)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
      padding: '20px'
    }}>
      <div style={{ 
        backgroundColor: 'var(--oat-50)', 
        width: '100%', maxWidth: '400px', 
        borderRadius: '20px', padding: '25px', textAlign: 'center' 
      }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 id="scanner-title" 
            style={{ fontFamily: 'var(--font-heading)' }}>Scan Receipt</h2>
          
          <button type='button'
          onClick={onClose} 
          disabled={scanning || submitting}
          aria-label='Close Scanner'
          style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>
            ✕
            </button>
        </div>

        {!scanning && scannedItems.length === 0 && (
          <div>
            <div style={{ 
              height: '200px', backgroundColor: 'var(--aubergine-100)', borderRadius: '15px', 
              display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', 
              marginBottom: '20px', border: '2px dashed var(--aubergine-900)' 
            }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>📷</div>
              
              <p style={{ color: 'var(--aubergine-700)', fontWeight: 'bold' }}>Point at your receipt</p>
              <p style={{ fontSize: '12px', color: 'var(--aubergine-700)' }}>(This is a simulated demo)</p>
            </div>
            
            <button type='button' onClick={handleSimulateScan} className="btn-primary" style={{ width: '100%' }}>
              Simulate Scan
            </button>
          </div>
        )}

        {scanning && (
          <div style={{ padding: '40px 0' }}>
            <div arial-hidden='true' 
            style={{ fontSize: '40px', marginBottom: '15px', animation: 'spin 2s linear infinite' }}>
                ⏳
            </div>
            
            <p role='status' 
            style={{ fontWeight: 'bold' }}>AI is reading your receipt...</p>
          </div>
        )}

        {scannedItems.length > 0 && (
          <div>
            <h3 style={{ marginBottom: '15px' }}>We found {scannedItems.length} items!</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
              {scannedItems.map((item) => (
                <div key={item} 
                style={{ backgroundColor: 'var(--oat-100)', padding: '12px', borderRadius: '10px', textAlign: 'left', fontWeight: 'bold' }}>
                  ✅ {item}
                </div>
              ))}
            </div>

            <button type='button'
              onClick={handleAddItems} 
              className="btn-primary" 
              disabled={submitting}
              style={{ width: '100%' }}
            >
              {submitting ? 'Adding items...' : 'Add to my kitchen'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}