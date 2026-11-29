import { Box, Button, Grid, Heading, Skeleton, Stack, Text, VStack } from "@chakra-ui/react"
import { useAuthStore } from "features/auth/store/auth-store"
import BalanceCard from "features/balance/components/balance-card"
import { useBalanceStore } from "features/balance/store/balance-store";
import RecentTransfers from "features/transfers/components/RecentTransfers/recent-transfers";
import TransfersChart from "features/transfers/components/TransfersChart/transfers-chart";
import { useTransfers } from "features/transfers/hook/useTransfers";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const DashboardPage = () => {

    const { balance, error, fetchBalance } = useBalanceStore();
    const { transfers, isLoading, error: transfersError, fetchTransfers } = useTransfers();
    const userName = useAuthStore(state => state.session?.user?.name)

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    if (error) return <Button onClick={fetchBalance} colorScheme='carbon'>{error} Reintentar</Button>;

    return (
        <Stack spacing={6} w="full">
            <Box>
                <Heading size="lg">¡Hola, {userName}!</Heading>
                <Text color="gray.500">Este es el resumen de tu cuenta.</Text>
            </Box>

            <Grid templateColumns={{ base: 'minmax(0, 1fr)', lg: '400px minmax(0, 1fr)' }} gap={6}>
                <Stack spacing={4}>
                    <BalanceCard
                        balance={balance?.accountBalance ?? 0}
                        currency={balance?.currency ?? 'USD'}
                        isLoading={!balance}
                    />
                    <Button as={Link} to="/transfer" colorScheme="carbon" size="lg">
                        Hacer transferencia
                    </Button>
                </Stack>

                {isLoading || !balance ? (
                    <Skeleton h="300px" borderRadius="xl" />
                ) : (
                    !transfersError && (
                        <TransfersChart transfers={transfers} currency={balance.currency} />
                    )
                )}
            </Grid>

            {transfersError ? (
                <Button onClick={fetchTransfers}>{transfersError} Reintentar</Button>
            ) : (
                !isLoading && <RecentTransfers transfers={transfers} />
            )}
        </Stack>
    )
}

export default DashboardPage