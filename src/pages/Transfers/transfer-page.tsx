import { Box, Button, Heading, Skeleton } from '@chakra-ui/react';
import { useEffect } from 'react';
import { useBalanceStore } from 'features/balance/store/balance-store';
import TransferFlow from 'features/transfers/components/TransferFlow/transfer-flow';
import { useLocation } from 'react-router-dom';

const TransferPage = () => {

    const { balance, error, fetchBalance } = useBalanceStore();
    const location = useLocation();
    const transferState = location.state as { payeerDocument?: unknown } | null;
    const initialPayeerDocument =
        typeof transferState?.payeerDocument === 'string' ? transferState.payeerDocument : '';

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
                    initialPayeerDocument={initialPayeerDocument}
                    onSuccess={fetchBalance}
                />
            ) : (
                <Skeleton h="300px" />
            )}
        </Box>
    );
};

export default TransferPage;