import { extendTheme } from '@chakra-ui/react';
import '@fontsource/ubuntu/300.css';
import '@fontsource/ubuntu/400.css';
import '@fontsource/ubuntu/500.css';
import '@fontsource/ubuntu/700.css';

const theme = extendTheme({
    styles: {
        global: {
            html: {
                scrollBehavior: 'smooth',
            },
            body: {
                minHeight: '100%',
                bg: 'app.canvas',
                color: 'app.text',
            },
            '#root': {
                minHeight: '100%',
            },
            '@media (prefers-reduced-motion: reduce)': {
                html: {
                    scrollBehavior: 'auto',
                },
            },
        },
    },
    fonts: {
        heading: `'Ubuntu', sans-serif`,
        body: `'Ubuntu', sans-serif;`,
    },
    colors: {
        mascot: {
            fur: '#EBF2F7',
            furLight: '#FFFFFF',
            furShadow: '#C5D5E4',
            skin: '#68B7F2',
            skinLight: '#98D2FC',
            skinShadow: '#3F88C5',
            blush: '#F5B7C9',
            mouth: '#3A1522',
            tongue: '#E87A90',
            eye: '#1A222D',
            sclera: '#F4F7FA',
            shine: '#FFFFFF',
        },
        carbon: {
            50: '#f5f5f5',
            100: '#e5e5e5',
            200: '#cccccc',
            300: '#a3a3a3',
            400: '#737373',
            500: '#171717',
            600: '#2e2e2e',
            700: '#404040',
            800: '#0f0f0f',
            900: '#000000'
        }
    },
    components: {
        Button: {
            defaultProps: { colorScheme: 'carbon' },
        }
    },
    config: {
        initialColorMode: 'light',
        useSystemColorMode: false,
    },
    semanticTokens: {
        colors: {
            app: {
                canvas: { default: 'gray.50', _dark: '#0B1220' },
                surface: { default: 'white', _dark: '#142239' },
                surfaceRaised: { default: 'white', _dark: '#1B2C43' },
                surfaceSunken: { default: 'gray.50', _dark: '#101B2B' },
                border: { default: 'gray.200', _dark: '#2D405A' },
                text: { default: 'gray.800', _dark: '#E7EEF8' },
                textMuted: { default: 'gray.600', _dark: '#A9B8CC' },
            },
            surface: { default: 'gray.50', _dark: '#1B2C43' },
        },
    },
})

export { theme }