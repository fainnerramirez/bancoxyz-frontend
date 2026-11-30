import { IconButton, useColorMode } from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@phosphor-icons/react';

export default function ColorModeButton() {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === 'dark';

  return (
    <IconButton
      variant="ghost"
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      icon={isDark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
      onClick={toggleColorMode}
      color="app.textMuted"
      borderRadius="lg"
      _hover={{ bg: 'app.surfaceSunken', color: 'app.text' }}
      _active={{ bg: 'app.surfaceSunken' }}
    />
  );
}