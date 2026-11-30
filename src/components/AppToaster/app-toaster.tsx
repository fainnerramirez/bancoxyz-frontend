import { useColorMode } from '@chakra-ui/react';
import type { CSSProperties } from 'react';
import { Toaster } from 'sonner';

type ToasterStyle = CSSProperties & {
    '--normal-bg': string;
    '--normal-bg-hover': string;
    '--normal-border': string;
    '--normal-border-hover': string;
    '--normal-text': string;
};

const AppToaster = () => {
    const { colorMode } = useColorMode();
    const style: ToasterStyle = {
        '--normal-bg': 'var(--chakra-colors-app-surface)',
        '--normal-bg-hover': 'var(--chakra-colors-app-surface-raised)',
        '--normal-border': 'var(--chakra-colors-app-border)',
        '--normal-border-hover': 'var(--chakra-colors-app-border)',
        '--normal-text': 'var(--chakra-colors-app-text)',
    };

    return (
        <Toaster
            theme={colorMode}
            position="top-right"
            richColors
            closeButton
            style={style}
        />
    );
}

export default AppToaster