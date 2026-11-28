import { extendTheme } from '@chakra-ui/react';
import '@fontsource/ubuntu';

const theme = extendTheme({
    fonts: {
        heading: `'Ubuntu', sans-serif`,
        body: `'Ubuntu', sans-serif;`,
    }
})

export { theme }