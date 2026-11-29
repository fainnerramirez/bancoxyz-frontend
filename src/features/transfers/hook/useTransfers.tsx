import { useCallback, useEffect, useState } from 'react';
import { getTransfers } from 'features/transfers/services/transfer-list-service';
import type { Transfer } from 'features/transfers/types';

export function useTransfers() {

    const [transfers, setTransfers] = useState<Transfer[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTransfers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const transfers = await getTransfers()
            setTransfers(transfers);
        } catch {
            setError('No pudimos cargar tus transferencias.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTransfers();
    }, [fetchTransfers]);

    return { transfers, isLoading, error, fetchTransfers };
}