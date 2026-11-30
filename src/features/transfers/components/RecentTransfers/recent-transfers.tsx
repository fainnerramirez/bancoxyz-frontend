import { Box, Button, Flex, Heading, Stack, Text } from '@chakra-ui/react';
import { ArrowRightIcon, ArrowsLeftRightIcon, ClockCounterClockwiseIcon } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import type { Transfer } from 'features/transfers/types';

interface RecentTransfersProps {
  transfers: Transfer[];
}

const formatDate = (date: string) => date.split('-').reverse().join('/');

const RecentTransfers = ({ transfers }: RecentTransfersProps) => (
  <Box
    borderWidth="1px"
    borderColor="mascot.furShadow"
    _dark={{ borderColor: 'gray.700', bg: 'gray.800' }}
    borderRadius="2xl"
    overflow="hidden"
  >
    <Flex
      justify="space-between"
      align={{ base: 'flex-start', sm: 'center' }}
      gap={3}
      p={{ base: 4, md: 5 }}
    >
      <Flex align="center" gap={3} minW={0}>
        <Flex
          align="center"
          justify="center"
          boxSize={11}
          flexShrink={0}
          borderRadius="xl"
          bg="mascot.skinLight"
          color="mascot.eye"
          _dark={{ bg: 'mascot.eye', color: 'mascot.skinLight' }}
        >
          <ClockCounterClockwiseIcon size={22} aria-hidden="true" />
        </Flex>
        <Box minW={0}>
          <Heading as="h2" size="md">
            Últimas transferencias
          </Heading>
          <Text fontSize="sm" color="gray.600" _dark={{ color: 'mascot.furShadow' }} mt={1}>
            Tus movimientos más recientes
          </Text>
        </Box>
      </Flex>
      <Button
        as={Link}
        to="/history"
        variant="outline"
        size="sm"
        flexShrink={0}
        borderColor="mascot.skinShadow"
        color="mascot.eye"
        rightIcon={<ArrowRightIcon size={16} aria-hidden="true" />}
        _hover={{ bg: 'mascot.fur' }}
        _dark={{
          borderColor: 'mascot.skinShadow',
          color: 'mascot.skinLight',
          _hover: { bg: 'gray.700' },
        }}
      >
        Ver historial
      </Button>
    </Flex>

    {transfers.length === 0 ? (
      <Flex
        direction="column"
        align="center"
        textAlign="center"
        px={5}
        py={10}
        borderTopWidth="1px"
        borderColor="mascot.furShadow"
        _dark={{ borderColor: 'gray.700' }}
      >
        <Flex
          align="center"
          justify="center"
          boxSize={12}
          borderRadius="full"
          bg="mascot.fur"
          color="mascot.skinShadow"
          _dark={{ bg: 'gray.700', color: 'mascot.skinLight' }}
          mb={3}
        >
          <ArrowsLeftRightIcon size={22} aria-hidden="true" />
        </Flex>
        <Text fontWeight="semibold">Aún no tienes transferencias</Text>
        <Text fontSize="sm" color="gray.600" _dark={{ color: 'mascot.furShadow' }} mt={1}>
          Cuando realices una, aparecerá aquí.
        </Text>
      </Flex>
    ) : (
      <Stack
        spacing={0}
        borderTopWidth="1px"
        borderColor="mascot.furShadow"
        _dark={{ borderColor: 'gray.700' }}
      >
        {transfers.slice(0, 5).map((transfer, index) => (
          <Flex
            key={`${transfer.payeer.document}-${index}`}
            align="center"
            justify="space-between"
            gap={4}
            px={{ base: 4, md: 5 }}
            py={4}
            borderBottomWidth={index < Math.min(transfers.length, 5) - 1 ? '1px' : '0'}
            borderColor="mascot.furShadow"
            _hover={{ bg: 'mascot.fur' }}
            _dark={{
              borderColor: 'gray.700',
              _hover: { bg: 'gray.700' },
            }}
            transition="background 0.15s ease"
          >
            <Flex align="center" gap={3} minW={0}>
              <Flex
                align="center"
                justify="center"
                boxSize={10}
                flexShrink={0}
                borderRadius="full"
                bg="mascot.skinLight"
                color="mascot.eye"
                _dark={{ bg: 'mascot.eye', color: 'mascot.skinLight' }}
              >
                <ArrowsLeftRightIcon size={18} aria-hidden="true" />
              </Flex>
              <Box minW={0}>
                <Text fontWeight="semibold" noOfLines={1}>
                  {transfer.payeer.name}
                </Text>
                <Text fontSize="sm" color="gray.600" _dark={{ color: 'mascot.furShadow' }}>
                  {formatDate(transfer.date)}
                </Text>
              </Box>
            </Flex>
            <Text
              fontWeight="bold"
              color="mascot.eye"
              _dark={{ color: 'mascot.furLight' }}
              whiteSpace="nowrap"
            >
              {transfer.currency} {transfer.value.toLocaleString('es-CO')}
            </Text>
          </Flex>
        ))}
      </Stack>
    )}
  </Box>
);

export default RecentTransfers;
