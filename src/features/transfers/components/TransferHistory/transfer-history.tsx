import { Flex, Stack, Text } from '@chakra-ui/react';
import { useState } from 'react';
import type { Transfer } from 'features/transfers/types';
import { EMPTY_FILTERS, filterTransfers } from 'features/transfers/utils/filter-transfers';
import TransferFilters from 'features/transfers/components/TransferFilter/transfer-filters';
import TransferTable from 'features/transfers/components/TransferTable/transfer-table';

export default function TransferHistory({ transfers }: { transfers: Transfer[] }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const filtered = filterTransfers(transfers, filters);

  return (
    <Stack spacing={3}>
      <TransferFilters filters={filters} onChange={setFilters} />
      <Flex justify="flex-end">
        <Text
          aria-live="polite"
          fontSize="xs"
          color="gray.600"
          _dark={{ color: 'gray.300' }}
        >
          Mostrando {filtered.length} de {transfers.length} transferencias
        </Text>
      </Flex>
      {filtered.length > 0 ? (
        <TransferTable transfers={filtered} />
      ) : (
        <Text textAlign="center" py={8}>
          {transfers.length === 0
            ? 'Aún no tienes transferencias.'
            : 'Ninguna transferencia coincide con los filtros.'}
        </Text>
      )}
    </Stack>
  );
}