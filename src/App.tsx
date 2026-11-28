import { Box } from '@chakra-ui/react';
import { NavbarPage } from 'components';
import LoginPage from 'pages/LoginPage';

function App() {
  return (
    <Box height={"100vh"}>
      <NavbarPage />
      <LoginPage />
    </Box>
  );
}

export default App;
