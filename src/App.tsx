import { Box } from '@chakra-ui/react';
import AppLayout from 'components/layout';
import ProtectedRoute from 'components/ProtectedRoute';
import { DashboardPage, LoginPage } from 'pages';
import TransferPage from 'pages/Transfers/transfer-page';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <Box minH={"100dvh"} display="flex" flexDirection="column">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path='/transfer' element={<TransferPage />} />
          </Route>
        </Route>
      </Routes>
    </Box>
  );
}

export default App;
