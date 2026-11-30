import { Button, Heading, Skeleton, Stack } from '@chakra-ui/react';
import TransferHistory from 'features/transfers/components/TransferHistory/transfer-history';
import { useTransfers } from 'features/transfers/hook/useTransfers';

const HistoryPage = () => {
  const { transfers, isLoading, error, fetchTransfers } = useTransfers();

  return (
    <Stack spacing={6} w="full">
      <Heading size="lg">Historial de transferencias</Heading>
      {isLoading ? (
        <Skeleton h="300px" />
      ) : error ? (
        <Button onClick={fetchTransfers}>{error} Reintentar</Button>
      ) : (
        <TransferHistory transfers={transfers} />
      )}
    </Stack>
  );
};

export default HistoryPage;