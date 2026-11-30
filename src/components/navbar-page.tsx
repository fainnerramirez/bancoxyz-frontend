import { Flex, IconButton } from '@chakra-ui/react';
import { SignOutIcon } from '@phosphor-icons/react';
import { useAuthStore } from 'features/auth/store/auth-store';
import ColorModeButton from './ColorModeButton/ColorModeButton';
import LogoApp from './logo';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      px={{ base: 4, md: 8 }}
      py={3}
      borderBottomWidth="1px"
    >
      <Link to={"/"}>
        <LogoApp />
      </Link>

      <Flex align="center" gap={2}>
        <ColorModeButton />
        <IconButton
          variant="ghost"
          aria-label="Cerrar sesión"
          icon={<SignOutIcon size={20} />}
          onClick={logout}
        />
      </Flex>
    </Flex>
  );
};

export default Navbar;