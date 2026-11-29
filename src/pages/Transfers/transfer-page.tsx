import { Box, Button, Heading, Skeleton } from '@chakra-ui/react';
import { useEffect } from 'react';
import { useBalanceStore } from 'features/balance/store/balance-store';
import TransferForm, { type TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';

const TransferPage = () => {
    
  const { balance, error, fetchBalance } = useBalanceStore();

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  const handleContinue = (values: TransferFormValues) => {
    console.log(values);
  };

  if (error) return <Button onClick={fetchBalance}>{error} Reintentar</Button>;

  return (
    <Box w="full" maxW="480px" mx="auto">
      <Heading size="lg" mb={6}>Nueva transferencia</Heading>
      {balance ? (
        <TransferForm
          currency={balance.currency}
          balance={balance.accountBalance}
          onSubmit={handleContinue}
        />
      ) : (
        <Skeleton h="300px" />
      )}
    </Box>
  );
};

export default TransferPage;