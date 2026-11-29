import { useColorMode } from '@chakra-ui/react';
import { Toaster } from 'sonner';

const AppToaster = () => {
    const { colorMode } = useColorMode();
    return <Toaster theme={colorMode} position="top-right" richColors closeButton />;
}

export default AppToaster