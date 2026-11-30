import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  SimpleGrid,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import { CaretDownIcon, FunnelIcon, MagnifyingGlassIcon } from '@phosphor-icons/react';
import { EMPTY_FILTERS, type TransferFiltersValues } from 'features/transfers/utils/filter-transfers';

interface TransferFiltersProps {
  filters: TransferFiltersValues;
  onChange: (filters: TransferFiltersValues) => void;
}

const FIELDS: { key: keyof Omit<TransferFiltersValues, 'name'>; label: string; type: string }[] = [
  { key: 'minValue', label: 'Valor mínimo', type: 'number' },
  { key: 'maxValue', label: 'Valor máximo', type: 'number' },
  { key: 'fromDate', label: 'Desde', type: 'date' },
  { key: 'toDate', label: 'Hasta', type: 'date' },
];

export default function TransferFilters({ filters, onChange }: TransferFiltersProps) {
  const hasFilters = Object.values(filters).some(Boolean);
  const { isOpen, onToggle } = useDisclosure();
  const activeAdvancedFilters = FIELDS.filter(({ key }) => Boolean(filters[key])).length;

  return (
    <Box
      borderWidth="1px"
      borderColor="#D7E4F0"
      borderRadius="xl"
      bg="blue.50"
      p={{ base: 3, md: 4 }}
      _dark={{ borderColor: 'app.border', bg: 'app.surfaceSunken' }}
    >
      <Box
        display="flex"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
      >
        <InputGroup size="sm" maxW={{ base: 'full', sm: '320px' }} flex="1 1 220px">
          <InputLeftElement pointerEvents="none" color="gray.400">
            <MagnifyingGlassIcon size={16} aria-hidden="true" />
          </InputLeftElement>
          <Input
            type="search"
            aria-label="Buscar por destinatario"
            placeholder="Buscar destinatario"
            value={filters.name}
            onChange={(event) => onChange({ ...filters, name: event.target.value })}
            bg="white"
            borderColor="blue.100"
            borderRadius="lg"
            _dark={{ bg: 'app.surfaceRaised', borderColor: 'app.border' }}
            _focusVisible={{ borderColor: 'blue.400', boxShadow: '0 0 0 1px var(--chakra-colors-blue-400)' }}
          />
        </InputGroup>

        <Button
          size="sm"
          variant="outline"
          colorScheme="blue"
          borderRadius="lg"
          aria-expanded={isOpen}
          aria-controls="transfer-advanced-filters"
          leftIcon={<FunnelIcon size={16} aria-hidden="true" />}
          rightIcon={
            <CaretDownIcon
              size={16}
              aria-hidden="true"
              style={{
                transform: isOpen ? 'rotate(180deg)' : undefined,
                transition: 'transform 150ms ease',
              }}
            />
          }
          onClick={onToggle}
        >
          Más filtros
          {activeAdvancedFilters > 0 && (
            <Text as="span" ml={1} fontWeight="bold">
              {activeAdvancedFilters}
            </Text>
          )}
        </Button>

        {hasFilters && (
          <Button
            size="sm"
            variant="ghost"
            color="blue.700"
            borderRadius="lg"
            _dark={{ color: 'blue.200' }}
            onClick={() => onChange(EMPTY_FILTERS)}
          >
            Limpiar
          </Button>
        )}
      </Box>

      <Box
        id="transfer-advanced-filters"
        display={isOpen ? 'block' : 'none'}
        mt={3}
        pt={3}
        borderTopWidth="1px"
        borderColor="blue.100"
        _dark={{ borderColor: 'gray.700' }}
      >
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={3}>
          {FIELDS.map(({ key, label, type }) => (
            <FormControl key={key}>
              <FormLabel
                mb={1}
                fontSize="xs"
                fontWeight="medium"
                color="gray.600"
                _dark={{ color: 'gray.300' }}
              >
                {label}
              </FormLabel>
              <Input
                type={type}
                size="sm"
                min={type === 'number' ? 0 : undefined}
                value={filters[key]}
                onChange={(event) => onChange({ ...filters, [key]: event.target.value })}
                bg="white"
                borderColor="blue.100"
                borderRadius="lg"
                _dark={{ bg: 'app.surfaceRaised', borderColor: 'app.border' }}
                _focusVisible={{
                  borderColor: 'blue.400',
                  boxShadow: '0 0 0 1px var(--chakra-colors-blue-400)',
                }}
              />
            </FormControl>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}