import { createContext, useContext, useEffect, useState } from 'react';

const AccessibilityContext = createContext(null);

const DEFAULT_PREFERENCES = {
    textSize: 'normal',
    textColour: 'aubergine',
    backgroundColour: 'oat'
};

const LIGHT_TEXT_COLOURS = {
    aubergine: {
        label: 'Dark aubergine',
        main: '#3A1D4A',
        secondary: '#5B3C6E'
    },
    black: {
        label: 'Black',
        main: '#000000',
        secondary: '#262626'
    },
    grey: {
        label: 'Dark grey',
        main: '#555555',
        secondary: '#666666'
    }
};

const DARK_TEXT_COLOURS = {
    white: {
        label: 'White',
        main: '#FFFFFF',
        secondary: '#E5E0EA'
    },
    lightGrey: {
        label: 'Light grey',
        main: '#E0E0E0',
        secondary: '#C4C4C4'
    }
};

const BACKGROUND_COLOURS = {
    oat: {
        label: 'Original oat',
        main: '#F3E9DC',
        card: '#FFF9F2',
        border: '#E6D3C2',
        accent: '#EDE5F2',
        isDark: false
    },
    cream: {
        label: 'Soft cream',
        main: '#F5F0E6',
        card: '#FFFCF5',
        border: '#E5DCCB',
        accent: '#EDE5F2',
        isDark: false
    },
    lilac: {
        label: 'Soft lilac',
        main: '#EDE7F5',
        card: '#F8F5FC',
        border: '#D9CEE8',
        accent: '#E4DAF0',
        isDark: false
    },
    green: {
        label: 'Soft green',
        main: '#E8F0E5',
        card: '#F5F8F2',
        border: '#D1DDCD',
        accent: '#DCE8D8',
        isDark: false
    },
    charcoal: {
        label: 'Charcoal',
        main: '#25212B',
        card: '#302B38',
        border: '#51495A',
        accent: '#443B50',
        isDark: true
    },
    midnight: {
        label: 'Midnight blue',
        main: '#202A38',
        card: '#293647',
        border: '#46566B',
        accent: '#35465C',
        isDark: true
    }
};

const TEXT_SCALES = {
    small: '0.9',
    normal: '1',
    large: '1.2',
    extraLarge: '1.4'
};

function getInitialPreferences() {
    try {
        const savedPreferences = localStorage.getItem('accessibility');

        if (!savedPreferences) return DEFAULT_PREFERENCES;

        const saved = JSON.parse(savedPreferences);

        const backgroundColour = Object.hasOwn(
            BACKGROUND_COLOURS,
            saved.backgroundColour
        )
            ? saved.backgroundColour
            : DEFAULT_PREFERENCES.backgroundColour;

        const isDark = BACKGROUND_COLOURS[backgroundColour].isDark;

        const availableTextColours = isDark
            ? DARK_TEXT_COLOURS
            : LIGHT_TEXT_COLOURS;

        return {
            textSize: Object.hasOwn(TEXT_SCALES, saved.textSize)
                ? saved.textSize
                : DEFAULT_PREFERENCES.textSize,

            textColour: Object.hasOwn(availableTextColours, saved.textColour)
                ? saved.textColour
                : (isDark ? 'white' : DEFAULT_PREFERENCES.textColour),

            backgroundColour
        };
    } catch {
        return DEFAULT_PREFERENCES;
    }
}

export function AccessibilityProvider({ children }) {
    const [preferences, setPreferences] = useState(getInitialPreferences);

    useEffect(() => {
        try {
            localStorage.setItem(
                'accessibility',
                JSON.stringify(preferences)
            );
        } catch (error) {
            console.error('Could not save accessibility preferences:', error);
        }

        const background =
            BACKGROUND_COLOURS[preferences.backgroundColour] ||
            BACKGROUND_COLOURS.oat;

        const availableTextColours = background.isDark
            ? DARK_TEXT_COLOURS
            : LIGHT_TEXT_COLOURS;

        const text =
            availableTextColours[preferences.textColour] ||
            (background.isDark
                ? DARK_TEXT_COLOURS.white
                : LIGHT_TEXT_COLOURS.aubergine);

        const root = document.documentElement;
        root.style.colorScheme = background.isDark ? 'dark' : 'light';

        // Apply text colours
        root.style.setProperty('--aubergine-900', text.main);
        root.style.setProperty('--aubergine-700', text.secondary);

        // Apply background and surface colours
        root.style.setProperty('--oat-100', background.main);
        root.style.setProperty('--oat-50', background.card);
        root.style.setProperty('--oat-300', background.border);
        root.style.setProperty('--aubergine-100', background.accent);

        // Apply text size
        root.style.setProperty(
            '--reading-scale',
            TEXT_SCALES[preferences.textSize] || '1'
        );
    }, [preferences]);

    const updatePreference = (name, value) => {
        setPreferences(current => {
            if (name === 'backgroundColour') {
                if (!Object.hasOwn(BACKGROUND_COLOURS, value)) {
                    return current;
                }

                const isDark = BACKGROUND_COLOURS[value].isDark;

                const availableTextColours = isDark
                    ? DARK_TEXT_COLOURS
                    : LIGHT_TEXT_COLOURS;

                const textColour = Object.hasOwn(
                    availableTextColours,
                    current.textColour
                )
                    ? current.textColour
                    : (isDark ? 'white' : 'aubergine');

                return {
                    ...current,
                    backgroundColour: value,
                    textColour
                };
            }

            if (name === 'textColour') {
                const background =
                    BACKGROUND_COLOURS[current.backgroundColour];

                const availableTextColours = background.isDark
                    ? DARK_TEXT_COLOURS
                    : LIGHT_TEXT_COLOURS;

                if (!Object.hasOwn(availableTextColours, value)) {
                    return current;
                }
            }

            if (name === 'textSize' && !Object.hasOwn(TEXT_SCALES, value)) {
                return current;
            }

            if (!['textSize', 'textColour'].includes(name)) {
                return current;
            }

            return {
                ...current,
                [name]: value
            };
        });
    };

    const resetPreferences = () => {
        setPreferences(DEFAULT_PREFERENCES);
    };

    return (
        <AccessibilityContext.Provider
            value={{
                preferences,
                updatePreference,
                resetPreferences
            }}
        >
            {children}
        </AccessibilityContext.Provider>
    );
}

export function useAccessibility() {
    const context = useContext(AccessibilityContext);

    if (!context) {
        throw new Error(
            'useAccessibility must be used inside an AccessibilityProvider'
        );
    }

    return context;
}
