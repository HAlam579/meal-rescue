import { useEffect, useRef } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

const BACKGROUND_OPTIONS = [
    { value: 'oat', label: 'Original oat', colour: '#F3E9DC' },
    { value: 'cream', label: 'Soft cream', colour: '#F5F0E6' },
    { value: 'lilac', label: 'Soft lilac', colour: '#EDE7F5' },
    { value: 'green', label: 'Soft green', colour: '#E8F0E5' },
    { value: 'charcoal', label: 'Charcoal', colour: '#25212B' },
    { value: 'midnight', label: 'Midnight blue', colour: '#202A38' }
];

export default function AccessibilityModal({ isOpen, onClose }) {
    const {
        preferences,
        updatePreference,
        resetPreferences
    } = useAccessibility();

    const originalPreferences = useRef(null);

    useEffect(() => {
        if (!isOpen) {
            originalPreferences.current = { ...preferences };
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                handleCancel();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const handleCancel = () => {
        if (originalPreferences.current) {
            if (originalPreferences.current.backgroundColour) {
                updatePreference('backgroundColour', originalPreferences.current.backgroundColour);
            }
            if (originalPreferences.current.textColour) {
                updatePreference('textColour', originalPreferences.current.textColour);
            }
            if (originalPreferences.current.textSize) {
                updatePreference('textSize', originalPreferences.current.textSize);
            }
        }
        onClose();
    };

    const handleDone = () => {
        onClose();
    };

    if (!isOpen) return null;

    const selectStyle = {
        width: '100%',
        padding: '12px',
        borderRadius: '10px',
        border: '1px solid var(--oat-300)',
        backgroundColor: 'var(--oat-50)',
        color: 'var(--aubergine-900)',
        fontFamily: 'var(--font-body)',
        fontSize: '16px',
        marginTop: '8px'
    };

    return (
        <div
            onClick={handleCancel}
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(58, 29, 74, 0.7)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px',
                zIndex: 3000
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="accessibility-modal-title"
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: 'var(--oat-50)',
                    color: 'var(--aubergine-900)',
                    width: '100%',
                    maxWidth: '450px',
                    maxHeight: '85vh',
                    overflowY: 'auto',
                    borderRadius: '20px',
                    padding: '25px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}
            >
                {/* Header */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '10px'
                    }}
                >
                    <h2
                        id="accessibility-modal-title"
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '22px',
                            margin: 0
                        }}
                    >
                        Accessibility & Reading Preferences
                    </h2>

                    <button
                        type="button"
                        onClick={handleCancel}
                        aria-label="Discard changes and close"
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '24px',
                            cursor: 'pointer',
                            color: 'var(--aubergine-900)'
                        }}
                    >
                        ×
                    </button>
                </div>

                <p style={{
                    color: 'var(--aubergine-700)',
                    fontSize: '14px',
                    marginBottom: '25px'
                }}>
                    Customise the appearance
                </p>

                {/* Text Size */}
                <div style={{ marginBottom: '20px' }}>
                    <label htmlFor="accessibility-text-size" style={{ fontWeight: 'bold' }}>
                        Text size
                    </label>

                    <select
                        id="accessibility-text-size"
                        value={preferences.textSize}
                        onChange={(e) => updatePreference('textSize', e.target.value)}
                        style={selectStyle}
                    >
                        <option value="small">Small</option>
                        <option value="normal">Normal</option>
                        <option value="large">Large</option>
                        <option value="extraLarge">Extra large</option>
                    </select>
                </div>

                {/* Text Colour */}
                <div style={{ marginBottom: '20px' }}>
                    <label
                        htmlFor="accessibility-text-colour"
                        style={{ fontWeight: 'bold' }}
                    >
                        Text colour
                    </label>

                    <select
                        id="accessibility-text-colour"
                        value={preferences.textColour}
                        onChange={(e) =>
                            updatePreference('textColour', e.target.value)
                        }
                        style={selectStyle}
                    >
                        {preferences.backgroundColour === 'charcoal' ||
                            preferences.backgroundColour === 'midnight' ? (
                            <>
                                <option value="white">White</option>
                                <option value="lightGrey">Light grey</option>
                            </>
                        ) : (
                            <>
                                <option value="aubergine">Dark aubergine</option>
                                <option value="black">Black</option>
                                <option value="grey">Dark grey</option>
                            </>
                        )}
                    </select>
                </div>

                {/* Background Colour */}
                <div style={{ marginBottom: '25px' }}>
                    <p
                        id="accessibility-background-colour"
                        style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                        Background colour
                    </p>

                    <p
                        style={{
                            fontSize: '13px',
                            color: 'var(--aubergine-700)',
                            marginBottom: '12px'
                        }}>
                        Choose a background that feels comfortable to read against.
                    </p>

                    <div
                        role="group"
                        aria-labelledby="accessibility-background-colour"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                            gap: '12px'
                        }}>

                        {BACKGROUND_OPTIONS.map((option) => {
                            const isSelected =
                                preferences.backgroundColour === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    aria-label={`${option.label} background`}
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                        updatePreference('backgroundColour', option.value)
                                    }
                                    style={{
                                        backgroundColor: option.colour,
                                        height: '65px', width: '100%', borderRadius: '12px',
                                        border: isSelected
                                            ? '3px solid var(--aubergine-900)'
                                            : '2px solid var(--oat-300)',
                                        cursor: 'pointer', display: 'flex', justifyContent: 'center',
                                        alignItems: 'center', outlineOffset: '3px'
                                    }}>

                                    {isSelected && (
                                        <span
                                            aria-hidden="true"
                                            style={{
                                                backgroundColor: 'var(--aubergine-900)', color: '#FFFFFF', width: '25px', height: '25px',
                                                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '15px', fontWeight: 'bold'
                                            }}>
                                            ✓
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <p
                        aria-live="polite"
                        style={{
                            fontSize: '13px', color: 'var(--aubergine-700)', marginTop: '10px'
                        }}>

                        Selected: {
                            BACKGROUND_OPTIONS.find(
                                option => option.value === preferences.backgroundColour
                            )?.label || 'Original oat'
                        }
                    </p>
                </div>

                {/* Reset Preferences */}
                <button
                    type="button"
                    className="btn-secondary"
                    onClick={resetPreferences}
                    style={{ width: '100%', marginBottom: '10px' }}
                >
                    Reset to defaults
                </button>

                <button
                    type="button"
                    className="btn-primary"
                    onClick={onClose}
                    style={{ width: '100%' }}
                >
                    Done
                </button>

                <p
                    style={{
                        fontSize: '12px', color: 'var(--aubergine-700)', textAlign: 'center', marginTop: '15px'
                    }}
                >
                    Your preferences are saved automatically.
                </p>
            </div>
        </div>
    );
}
