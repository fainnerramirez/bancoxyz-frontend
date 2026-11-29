import { Box } from '@chakra-ui/react';
import { NavbarPage } from 'components';
import LoginPage from 'pages/LoginPage';

function App() {
  return (
    <Box minH={"100dvh"} display="flex" flexDirection="column">
      {/* <NavbarPage /> */}
      <LoginPage />
    </Box>
  );
}

export default App;
