import {
  Box,
  Flex,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import { ArrowsLeftRightIcon } from '@phosphor-icons/react';
import type { Transfer } from 'features/transfers/types';

const formatDate = (date: string) => date.split('-').reverse().join('/');

const Recipient = ({ transfer }: { transfer: Transfer }) => (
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
        {transfer.payeer.document}
      </Text>
    </Box>
  </Flex>
);

const Amount = ({ transfer }: { transfer: Transfer }) => (
  <Text fontWeight="bold" color="mascot.eye" _dark={{ color: 'mascot.furLight' }} whiteSpace="nowrap">
    {transfer.currency} {transfer.value.toLocaleString('es-CO')}
  </Text>
);

export default function TransferTable({ transfers }: { transfers: Transfer[] }) {
  return (
    <>
      <Stack display={{ base: 'flex', md: 'none' }} spacing={3}>
        {transfers.map((transfer, index) => (
          <Flex
            key={`${transfer.date}-${transfer.payeer.document}-${index}`}
            align="center"
            justify="space-between"
            gap={3}
            p={4}
            borderWidth="1px"
            borderColor="mascot.furShadow"
            borderRadius="xl"
            bg="white"
            _dark={{ borderColor: 'app.border', bg: 'app.surface' }}
          >
            <Stack spacing={2} minW={0}>
              <Recipient transfer={transfer} />
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'mascot.furShadow' }} pl={13}>
                {formatDate(transfer.date)}
              </Text>
            </Stack>
            <Amount transfer={transfer} />
          </Flex>
        ))}
      </Stack>

      <TableContainer
        display={{ base: 'none', md: 'block' }}
        borderWidth="1px"
        borderColor="mascot.furShadow"
        borderRadius="2xl"
        overflow="hidden"
        bg="white"
        _dark={{ borderColor: 'app.border', bg: 'app.surface' }}
      >
        <Table size="md">
          <Thead bg="mascot.fur" _dark={{ bg: 'app.surfaceRaised' }}>
            <Tr>
              <Th
                py={4}
                color="mascot.eye"
                fontSize="xs"
                letterSpacing="0.08em"
                textTransform="uppercase"
                borderColor="mascot.furShadow"
                _dark={{ color: 'mascot.furLight', borderColor: 'gray.600' }}
              >
                Destinatario
              </Th>
              <Th
                py={4}
                color="mascot.eye"
                fontSize="xs"
                letterSpacing="0.08em"
                textTransform="uppercase"
                borderColor="mascot.furShadow"
                _dark={{ color: 'mascot.furLight', borderColor: 'gray.600' }}
              >
                Fecha
              </Th>
              <Th
                py={4}
                color="mascot.eye"
                fontSize="xs"
                letterSpacing="0.08em"
                textTransform="uppercase"
                borderColor="mascot.furShadow"
                _dark={{ color: 'mascot.furLight', borderColor: 'gray.600' }}
                isNumeric
              >
                Valor
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {transfers.map((transfer, index) => (
              <Tr
                key={`${transfer.date}-${transfer.payeer.document}-${index}`}
                _hover={{ bg: 'mascot.fur' }}
                _dark={{ _hover: { bg: 'gray.700' } }}
                transition="background 0.15s ease"
              >
                <Td borderColor="mascot.furShadow" _dark={{ borderColor: 'gray.700' }}>
                  <Recipient transfer={transfer} />
                </Td>
                <Td borderColor="mascot.furShadow" _dark={{ borderColor: 'gray.700' }}>
                  <Text fontWeight="medium">{formatDate(transfer.date)}</Text>
                </Td>
                <Td borderColor="mascot.furShadow" _dark={{ borderColor: 'gray.700' }} isNumeric>
                  <Amount transfer={transfer} />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </>
  );
}
