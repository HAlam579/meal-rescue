import { useState, useEffect } from 'react';

export default function CookingMode({ recipe, onClose }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    // Individual steps
    // const steps = (recipe.instructions || '')
    //     .split(/\r?\n/)
    //     .map(step => step.trim())
    //     .filter(step => step.length > 0)
    //     .map(step => step.replace(/^(?:step\s*)?\d+[\).:-]\s*/i, ''));
    const steps = (recipe.instructions || '')
        .replace(/\r?\n/g, ' ')
        .split(/(?<=\.)\s+(?=\d+\.)/)
        .map(step => step.trim())
        .filter(step => step.length > 0)
        .map(step => step.replace(/^\d+\.\s*/, ''));

    // Cooking stopwatch
    useEffect(() => {
        if (isPaused || isFinished) return;

        const timer = setInterval(() => {
            setElapsedSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [isPaused, isFinished]);

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        const pad = value => String(value).padStart(2, '0');

        if (hours > 0) {
            return `${pad(hours)}:${pad(minutes)}:${pad(remainingSeconds)}`;
        }

        return `${pad(minutes)}:${pad(remainingSeconds)}`;
    };

    const progress = steps.length > 0
        ? ((currentStep + 1) / steps.length) * 100
        : 0;

    const handleFinish = () => {
        setIsPaused(true);
        setIsFinished(true);
    };

    // No instructions available
    if (steps.length === 0) {
        return (
            <div style={styles.overlay}>
                <div style={styles.container}>
                    <h1 style={styles.heading}>No instructions available</h1>
                    <p style={styles.description}>
                        This recipe doesn't have any cooking instructions yet.
                    </p>
                    <button className="btn-primary" onClick={onClose}>
                        Back to Recipe
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.overlay}>
            <div style={styles.container}>

                {/* Header */}
                <div style={styles.header}>
                    <button
                        type="button"
                        onClick={onClose}
                        style={styles.exitButton}
                    >
                        ← Exit Cooking Mode
                    </button>

                    <span style={styles.brand}>🍳 MEAL RESCUE</span>
                </div>

                {!isFinished ? (
                    <>
                        {/* Recipe information */}
                        <div style={styles.recipeInfo}>
                            <p style={styles.eyebrow}>COOKING MODE</p>

                            <h1 style={styles.heading}>
                                {recipe.name}
                            </h1>

                            <div style={styles.timeInfo}>
                                <span>⏱ Estimated time: {recipe.time_minutes} min</span>
                                <span>🍽 {recipe.servings} servings</span>
                            </div>
                        </div>

                        {/* Step progress */}
                        <div style={styles.progressSection}>
                            <div style={styles.progressLabels}>
                                <span>Step {currentStep + 1} of {steps.length}</span>
                                <span>{Math.round(progress)}% complete</span>
                            </div>

                            <div style={styles.progressTrack}>
                                <div
                                    style={{
                                        ...styles.progressFill,
                                        width: `${progress}%`
                                    }}
                                />
                            </div>
                        </div>

                        {/* Current instruction */}
                        <div style={styles.stepCard}>
                            <p style={styles.stepLabel}>
                                STEP {currentStep + 1}
                            </p>

                            <h2 style={styles.instruction}>
                                {steps[currentStep]}
                            </h2>

                            <p style={styles.stepHint}>
                                Take your time and follow each instruction carefully.
                            </p>
                        </div>

                        {/* Stopwatch */}
                        <div style={styles.stopwatch}>
                            <div>
                                <p style={styles.stopwatchLabel}>TIME ELAPSED</p>
                                <p style={styles.stopwatchTime}>
                                    {formatTime(elapsedSeconds)}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsPaused(prev => !prev)}
                                style={styles.pauseButton}
                            >
                                {isPaused ? '▶ Resume' : 'Ⅱ Pause'}
                            </button>
                        </div>

                        {/* Step navigation */}
                        <div style={styles.navigation}>
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => setCurrentStep(prev => prev - 1)}
                                disabled={currentStep === 0}
                                style={styles.navButton}
                            >
                                ← Back
                            </button>

                            {currentStep < steps.length - 1 ? (
                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={() => setCurrentStep(prev => prev + 1)}
                                    style={styles.navButton}
                                >
                                    Next →
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={handleFinish}
                                    style={styles.navButton}
                                >
                                    Finish Cooking ✓
                                </button>
                            )}
                        </div>
                    </>
                ) : (
                    /* Completion screen */
                    <div style={styles.completion}>
                        <div style={styles.completionIcon}>🎉</div>

                        <p style={styles.eyebrow}>RECIPE COMPLETED</p>

                        <h1 style={styles.heading}>
                            Well done!
                        </h1>

                        <p style={styles.description}>
                            You've completed all the steps for {recipe.name}.
                        </p>

                        <div style={styles.completionTime}>
                            <p style={styles.stopwatchLabel}>YOUR COOKING TIME</p>
                            <p style={styles.stopwatchTime}>
                                {formatTime(elapsedSeconds)}
                            </p>
                            <p style={styles.stepHint}>
                                Estimated recipe time: {recipe.time_minutes} minutes
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn-primary"
                            onClick={onClose}
                            style={{ width: '100%', marginTop: '25px' }}
                        >
                            Back to Recipe
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

const styles = {
    overlay: {
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'var(--oat-100)',
        overflowY: 'auto',
        padding: '25px 20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },

    container: {
        width: '100%',
        maxWidth: '650px',
        margin: 'auto',
        padding: '10px 0 30px'
    },

    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '35px'
    },

    exitButton: {
        border: 'none',
        background: 'none',
        color: 'var(--aubergine-900)',
        fontSize: '14px',
        fontWeight: 'bold',
        cursor: 'pointer',
        padding: '8px 0'
    },

    brand: {
        color: 'var(--aubergine-900)',
        fontWeight: 'bold',
        fontSize: '13px',
        letterSpacing: '1px'
    },

    recipeInfo: {
        marginBottom: '30px'
    },

    eyebrow: {
        color: 'var(--olive-600)',
        fontSize: '12px',
        fontWeight: 'bold',
        letterSpacing: '2px',
        marginBottom: '10px'
    },

    heading: {
        fontFamily: 'var(--font-heading)',
        fontSize: '30px',
        lineHeight: '1.25',
        color: 'var(--aubergine-900)',
        marginBottom: '15px'
    },

    timeInfo: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '15px',
        color: 'var(--aubergine-700)',
        fontSize: '13px',
        fontWeight: 'bold'
    },

    progressSection: {
        marginBottom: '30px'
    },

    progressLabels: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '10px',
        fontSize: '13px',
        fontWeight: 'bold',
        color: 'var(--aubergine-700)',
        marginBottom: '10px'
    },

    progressTrack: {
        height: '10px',
        backgroundColor: 'var(--oat-300)',
        borderRadius: '20px',
        overflow: 'hidden'
    },

    progressFill: {
        height: '100%',
        backgroundColor: 'var(--olive-600)',
        borderRadius: '20px',
        transition: 'width 0.3s ease'
    },

    stepCard: {
        backgroundColor: 'var(--oat-50)',
        border: '1px solid var(--oat-300)',
        borderRadius: '24px',
        padding: '40px 25px',
        minHeight: '230px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        marginBottom: '20px',
        boxShadow: '0 4px 15px rgba(58, 29, 74, 0.06)'
    },

    stepLabel: {
        color: 'var(--olive-600)',
        fontSize: '14px',
        fontWeight: 'bold',
        letterSpacing: '2px',
        marginBottom: '20px'
    },

    instruction: {
        fontFamily: 'var(--font-heading)',
        fontSize: '23px',
        lineHeight: '1.5',
        color: 'var(--aubergine-900)',
        marginBottom: '20px'
    },

    stepHint: {
        color: 'var(--aubergine-700)',
        fontSize: '13px',
        lineHeight: '1.5'
    },

    stopwatch: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '15px',
        backgroundColor: 'var(--aubergine-100)',
        borderRadius: '18px',
        padding: '16px 20px',
        marginBottom: '25px'
    },

    stopwatchLabel: {
        color: 'var(--aubergine-700)',
        fontSize: '11px',
        fontWeight: 'bold',
        letterSpacing: '1px',
        marginBottom: '5px'
    },

    stopwatchTime: {
        color: 'var(--aubergine-900)',
        fontSize: '26px',
        fontWeight: 'bold',
        fontVariantNumeric: 'tabular-nums'
    },

    pauseButton: {
        backgroundColor: 'var(--oat-50)',
        color: 'var(--aubergine-900)',
        border: '1px solid var(--aubergine-900)',
        borderRadius: '12px',
        padding: '10px 15px',
        fontWeight: 'bold',
        cursor: 'pointer',
        whiteSpace: 'nowrap'
    },

    navigation: {
        display: 'flex',
        gap: '12px'
    },

    navButton: {
        flex: 1,
        minHeight: '50px'
    },

    completion: {
        textAlign: 'center',
        padding: '30px 10px'
    },

    completionIcon: {
        fontSize: '65px',
        marginBottom: '20px'
    },

    description: {
        color: 'var(--aubergine-700)',
        fontSize: '15px',
        lineHeight: '1.6',
        marginBottom: '25px'
    },

    completionTime: {
        backgroundColor: 'var(--aubergine-100)',
        borderRadius: '18px',
        padding: '20px'
    }
};
