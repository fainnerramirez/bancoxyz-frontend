import { Button, FormControl, FormLabel, Input, SimpleGrid, Stack } from '@chakra-ui/react';
import { EMPTY_FILTERS, TransferFiltersValues } from 'features/transfers/utils/filter-transfers';

interface TransferFiltersProps {
  filters: TransferFiltersValues;
  onChange: (filters: TransferFiltersValues) => void;
}

const FIELDS: { key: keyof TransferFiltersValues; label: string; type: string }[] = [
  { key: 'name', label: 'Destinatario', type: 'search' },
  { key: 'minValue', label: 'Valor mínimo', type: 'number' },
  { key: 'maxValue', label: 'Valor máximo', type: 'number' },
  { key: 'fromDate', label: 'Desde', type: 'date' },
  { key: 'toDate', label: 'Hasta', type: 'date' },
];

export default function TransferFilters({ filters, onChange }: TransferFiltersProps) {
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <Stack spacing={3}>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 5 }} spacing={3}>
        {FIELDS.map(({ key, label, type }) => (
          <FormControl key={key}>
            <FormLabel fontSize="sm">{label}</FormLabel>
            <Input
              type={type}
              min={type === 'number' ? 0 : undefined}
              value={filters[key]}
              onChange={(event) => onChange({ ...filters, [key]: event.target.value })}
            />
          </FormControl>
        ))}
      </SimpleGrid>

      <Button
        alignSelf="flex-end"
        variant="ghost"
        isDisabled={!hasFilters}
        onClick={() => onChange(EMPTY_FILTERS)}
      >
        Limpiar filtros
      </Button>
    </Stack>
  );
}