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
            surface: { default: 'gray.50', _dark: 'gray.700' },
        },
    },
})

export { theme }