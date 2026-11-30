import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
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
import { ArrowRightIcon, ArrowsLeftRightIcon } from '@phosphor-icons/react';
import type { Transfer } from 'features/transfers/types';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface TransfersOverviewProps {
  transfers: Transfer[];
}

interface RecipientSummary {
  document: string;
  name: string;
  transferCount: number;
  latestDate: string;
  latestValue: number;
  latestCurrency: string;
  totalsByCurrency: Map<string, number>;
}

const getFrequentRecipients = (transfers: Transfer[]): RecipientSummary[] => {
  const recipients = new Map<string, RecipientSummary>();

  transfers.forEach((transfer) => {
    const document = transfer.payeer.document;
    const recipient = recipients.get(document);

    if (!recipient) {
      recipients.set(document, {
        document,
        name: transfer.payeer.name,
        transferCount: 1,
        latestDate: transfer.date,
        latestValue: transfer.value,
        latestCurrency: transfer.currency,
        totalsByCurrency: new Map([[transfer.currency, transfer.value]]),
      });
      return;
    }

    recipient.transferCount += 1;
    recipient.totalsByCurrency.set(
      transfer.currency,
      (recipient.totalsByCurrency.get(transfer.currency) ?? 0) + transfer.value
    );

    if (transfer.date >= recipient.latestDate) {
      recipient.latestDate = transfer.date;
      recipient.latestValue = transfer.value;
      recipient.latestCurrency = transfer.currency;
    }
  });

  return Array.from(recipients.values())
    .sort((first, second) =>
      second.transferCount - first.transferCount || second.latestDate.localeCompare(first.latestDate)
    )
    .slice(0, 4);
};

const formatDate = (date: string) => date.split('-').reverse().join('/');

const formatMoney = (value: number, currency: string) => {
  try {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString('es-CO')}`;
  }
};

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <Flex
    justify="space-between"
    align="flex-start"
    gap={4}
    py={3}
    borderBottomWidth="1px"
    borderColor="gray.100"
    _dark={{ borderColor: 'gray.700' }}
  >
    <Text fontSize="sm" color="gray.500" flexShrink={0} _dark={{ color: 'gray.400' }}>
      {label}
    </Text>
    <Text fontSize="sm" fontWeight="semibold" textAlign="right" wordBreak="break-word">
      {value}
    </Text>
  </Flex>
);

export default function TransfersOverview({ transfers }: TransfersOverviewProps) {
  const recipients = getFrequentRecipients(transfers);
  const [selectedRecipient, setSelectedRecipient] = useState<RecipientSummary | null>(null);

  return (
    <>
      <Box
        borderWidth="1px"
        borderColor="#D7E4F0"
        bg="white"
        _dark={{ borderColor: '#3B5A78', bg: 'gray.800' }}
        borderRadius="2xl"
        overflow="hidden"
        boxShadow="sm"
      >
        <Flex
          justify="space-between"
          align={{ base: 'flex-start', sm: 'center' }}
          gap={3}
          p={{ base: 4, md: 5 }}
          bgGradient="linear(to-br, #14385B, #1D5A8A)"
          color="white"
        >
          <Box minW={0}>
            <Heading as="h2" size="md">
              Transferencias y destinatarios
            </Heading>
            <Text fontSize="sm" color="whiteAlpha.800" mt={1}>
              Actividad reciente y accesos rápidos
            </Text>
          </Box>
          <Button
            as={Link}
            to="/history"
            variant="outline"
            size="sm"
            flexShrink={0}
            borderColor="whiteAlpha.600"
            color="white"
            rightIcon={<ArrowRightIcon size={16} aria-hidden="true" />}
            _hover={{ bg: 'whiteAlpha.200' }}
            _focusVisible={{ outline: '2px solid', outlineColor: 'blue.200' }}
          >
            Ver todas
          </Button>
        </Flex>

        {recipients.length === 0 ? (
          <Flex
            id="destinatarios"
            direction="column"
            align="center"
            textAlign="center"
            px={5}
            py={10}
            borderTopWidth="1px"
            borderColor="#D7E4F0"
            bg="blue.50"
            _dark={{ borderColor: '#3B5A78', bg: 'gray.900' }}
          >
            <Box
              display="grid"
              placeItems="center"
              boxSize={12}
              mb={3}
              borderRadius="full"
              bg="blue.100"
              color="blue.800"
              _dark={{ bg: 'blue.900', color: 'blue.200' }}
            >
              <ArrowsLeftRightIcon size={22} aria-hidden="true" />
            </Box>
            <Text fontWeight="semibold" color="gray.800" _dark={{ color: 'white' }}>
              Aún no tienes transferencias
            </Text>
            <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.300' }} mt={1}>
              Cuando realices una, aquí verás la actividad y tus destinatarios frecuentes.
            </Text>
          </Flex>
        ) : (
          <TableContainer
            id="destinatarios"
            borderTopWidth="1px"
            borderColor="#D7E4F0"
            bg="blue.50"
            _dark={{ borderColor: '#3B5A78', bg: 'gray.900' }}
          >
            <Table size="md" minW={{ base: '760px', md: 'full' }}>
              <Thead bg="blue.100" _dark={{ bg: 'gray.700' }}>
                <Tr>
                  <Th color="blue.900" borderColor="blue.200" _dark={{ color: 'blue.100', borderColor: 'gray.600' }}>
                    Destinatario
                  </Th>
                  <Th color="blue.900" borderColor="blue.200" _dark={{ color: 'blue.100', borderColor: 'gray.600' }}>
                    Actividad
                  </Th>
                  <Th color="blue.900" borderColor="blue.200" _dark={{ color: 'blue.100', borderColor: 'gray.600' }}>
                    Última transferencia
                  </Th>
                  <Th
                    isNumeric
                    color="blue.900"
                    borderColor="blue.200"
                    _dark={{ color: 'blue.100', borderColor: 'gray.600' }}
                  >
                    Último envío
                  </Th>
                  <Th
                    textAlign="right"
                    color="blue.900"
                    borderColor="blue.200"
                    _dark={{ color: 'blue.100', borderColor: 'gray.600' }}
                  >
                    Acciones
                  </Th>
                </Tr>
              </Thead>
              <Tbody>
                {recipients.map((recipient) => (
                  <Tr
                    key={recipient.document}
                    bg="white"
                    _hover={{ bg: 'blue.50' }}
                    _dark={{ bg: 'gray.800', _hover: { bg: 'gray.700' } }}
                    transition="background 150ms ease"
                  >
                    <Td borderColor="blue.100" _dark={{ borderColor: 'gray.700' }}>
                      <Flex align="center" gap={3} minW={0}>
                        <Avatar
                          name={recipient.name}
                          size="sm"
                          bg="blue.100"
                          color="#14385B"
                          flexShrink={0}
                          _dark={{ bg: '#1D5A8A', color: 'white' }}
                        />
                        <Box minW={0}>
                          <Text fontWeight="semibold" noOfLines={1}>
                            {recipient.name}
                          </Text>
                          <Text fontSize="xs" color="gray.500" _dark={{ color: 'gray.400' }}>
                            Doc. ••••{recipient.document.slice(-4)}
                          </Text>
                        </Box>
                      </Flex>
                    </Td>
                    <Td borderColor="blue.100" _dark={{ borderColor: 'gray.700' }}>
                      <Badge colorScheme="blue" borderRadius="full" px={2} py={1}>
                        {recipient.transferCount}{' '}
                        {recipient.transferCount === 1 ? 'transferencia' : 'transferencias'}
                      </Badge>
                    </Td>
                    <Td borderColor="blue.100" _dark={{ borderColor: 'gray.700' }}>
                      <Text fontWeight="medium" whiteSpace="nowrap">
                        {formatDate(recipient.latestDate)}
                      </Text>
                    </Td>
                    <Td isNumeric borderColor="blue.100" _dark={{ borderColor: 'gray.700' }}>
                      <Text fontWeight="bold" color="blue.800" whiteSpace="nowrap" _dark={{ color: 'blue.200' }}>
                        {formatMoney(recipient.latestValue, recipient.latestCurrency)}
                      </Text>
                    </Td>
                    <Td borderColor="blue.100" _dark={{ borderColor: 'gray.700' }}>
                      <Flex justify="flex-end" gap={2}>
                        <Button
                          size="sm"
                          variant="outline"
                          colorScheme="blue"
                          onClick={() => setSelectedRecipient(recipient)}
                          _focusVisible={{ outline: '2px solid', outlineColor: 'blue.400' }}
                        >
                          Detalles
                        </Button>
                        <Button
                          as={Link}
                          to="/transfer"
                          state={{ payeerDocument: recipient.document }}
                          size="sm"
                          colorScheme="blue"
                          leftIcon={<ArrowsLeftRightIcon size={16} aria-hidden="true" />}
                        >
                          Transferir
                        </Button>
                      </Flex>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        )}
      </Box>

      <Modal isOpen={Boolean(selectedRecipient)} onClose={() => setSelectedRecipient(null)} isCentered>
        <ModalOverlay />
        <ModalContent mx={4} borderRadius="2xl" overflow="hidden">
          <Box
            h="112px"
            bgGradient="linear(to-br, #14385B, #4AA3D8)"
            position="relative"
            overflow="hidden"
          >
            <Box
              position="absolute"
              top="-35px"
              right="-15px"
              boxSize="120px"
              borderRadius="full"
              bg="whiteAlpha.200"
              aria-hidden="true"
            />
            <Box
              position="absolute"
              bottom="-65px"
              left="35%"
              boxSize="120px"
              borderRadius="full"
              bg="blue.200"
              opacity={0.25}
              aria-hidden="true"
            />
          </Box>
          <ModalHeader
            position="absolute"
            top={0}
            color="white"
            fontSize="sm"
            fontWeight="semibold"
            zIndex={1}
          >
            Detalles del destinatario
          </ModalHeader>
          <ModalCloseButton
            top={3}
            right={3}
            color="white"
            bg="whiteAlpha.200"
            _hover={{ bg: 'whiteAlpha.300' }}
            zIndex={2}
          />
          <ModalBody pt={0} pb={6}>
            {selectedRecipient && (
              <>
                <Flex direction="column" align="flex-start" mt={-10} position="relative">
                  <Avatar
                    name={selectedRecipient.name}
                    size="xl"
                    borderWidth="4px"
                    borderColor="white"
                    bg="blue.100"
                    color="#14385B"
                    boxShadow="md"
                    _dark={{ borderColor: 'gray.800', bg: '#1D5A8A', color: 'white' }}
                  />
                  <Badge mt={3} colorScheme="blue" borderRadius="full" px={3} py={1}>
                    Destinatario frecuente
                  </Badge>
                  <Heading as="h3" size="md" mt={2}>
                    {selectedRecipient.name}
                  </Heading>
                  <Text fontSize="sm" color="gray.500" _dark={{ color: 'gray.400' }}>
                    Resumen de actividad
                  </Text>
                </Flex>

                <Stack spacing={0} mt={5}>
                  <DetailRow
                    label="Documento"
                    value={`••••${selectedRecipient.document.slice(-4)}`}
                  />
                  <DetailRow
                    label="Transferencias realizadas"
                    value={`${selectedRecipient.transferCount}`}
                  />
                  <DetailRow
                    label="Última transferencia"
                    value={formatDate(selectedRecipient.latestDate)}
                  />
                  <DetailRow
                    label="Último valor enviado"
                    value={formatMoney(selectedRecipient.latestValue, selectedRecipient.latestCurrency)}
                  />
                  <DetailRow
                    label="Total enviado"
                    value={Array.from(
                      selectedRecipient.totalsByCurrency,
                      ([currency, total]) => formatMoney(total, currency)
                    ).join(' · ')}
                  />
                </Stack>

                <Button
                  as={Link}
                  to="/transfer"
                  state={{ payeerDocument: selectedRecipient.document }}
                  w="full"
                  mt={5}
                  colorScheme="blue"
                  leftIcon={<ArrowsLeftRightIcon size={18} aria-hidden="true" />}
                >
                  Transferir de nuevo
                </Button>
              </>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
