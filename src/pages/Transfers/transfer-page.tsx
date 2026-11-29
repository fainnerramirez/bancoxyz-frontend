import { Box, Button, Heading, Skeleton } from '@chakra-ui/react';
import { useEffect } from 'react';
import { useBalanceStore } from 'features/balance/store/balance-store';
import TransferForm, { type TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';
import TransferFlow from 'features/transfers/components/TransferFlow/transfer-flow';

const TransferPage = () => {

    const { balance, error, fetchBalance } = useBalanceStore();

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    //   const handleContinue = (values: TransferFormValues) => {
    //     console.log(values);
    //   };

    if (error) return <Button onClick={fetchBalance}>{error} Reintentar</Button>;

    return (
        <Box w="full" maxW="480px" mx="auto">
            {balance ? (
                <TransferFlow
                    currency={balance.currency}
                    accountBalance={balance.accountBalance}
                    onSuccess={fetchBalance}
                />
            ) : (
                <Skeleton h="300px" />
            )}
        </Box>
    );
};

export default TransferPage;