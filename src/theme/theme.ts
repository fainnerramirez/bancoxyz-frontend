import { extendTheme } from '@chakra-ui/react';
import '@fontsource/ubuntu/300.css';
import '@fontsource/ubuntu/400.css';
import '@fontsource/ubuntu/500.css';
import '@fontsource/ubuntu/700.css';

const theme = extendTheme({
    fonts: {
        heading: `'Ubuntu', sans-serif`,
        body: `'Ubuntu', sans-serif;`,
    },
    colors: {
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