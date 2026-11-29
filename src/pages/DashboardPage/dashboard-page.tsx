import { Button, Heading } from "@chakra-ui/react"
import { useAuthStore } from "features/auth/store/auth-store"
import BalanceCard from "features/balance/components/balance-card"
import { useBalanceStore } from "features/balance/store/balance-store";
import { useEffect } from "react";

const DashboardPage = () => {

    const { balance, error, fetchBalance } = useBalanceStore();
    const logout = useAuthStore(state => state.logout)

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    if (error) return <Button onClick={fetchBalance} colorScheme='carbon'>{error} Reintentar</Button>;

    return (
        <>
            <BalanceCard
                balance={balance?.accountBalance || 0}
                currency={balance?.currency || "USD"}
                isLoading={!balance}
            />
            <Button colorScheme="carbon" onClick={logout}>Logout</Button>
        </>
    )
}

export default DashboardPage