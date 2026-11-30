import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ShieldCheckIcon } from '@phosphor-icons/react';
import type { TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';

interface TransferConfirmModalProps {
  transfer: TransferFormValues | null;
  currency: string;
  isSending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const Detail = ({ label, value }: { label: string; value: string }) => (
  <Flex justify="space-between" align="center" gap={4}>
    <Text color="app.textMuted">{label}</Text>
    <Text fontWeight="semibold" textAlign="right" wordBreak="break-word">{value}</Text>
  </Flex>
);

export default function TransferConfirmModal({
  transfer, currency, isSending, onCancel, onConfirm,
}: TransferConfirmModalProps) {
  return (
    <Modal
      isOpen={Boolean(transfer)}
      onClose={onCancel}
      closeOnEsc={!isSending}
      closeOnOverlayClick={!isSending}
      isCentered
      size="md"
    >
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(4px)" />
      <ModalContent
        mx={4}
        overflow="hidden"
        borderWidth="1px"
        borderColor="app.border"
        borderRadius="2xl"
        bg="app.surface"
        boxShadow="2xl"
      >
        <ModalHeader pb={2} pt={6} px={{ base: 5, md: 7 }}>
          <HStack spacing={3} align="flex-start">
            <Flex
              flexShrink={0}
              align="center"
              justify="center"
              boxSize={11}
              borderRadius="xl"
              bg="blue.50"
              color="blue.600"
              _dark={{ bg: 'blue.900', color: 'blue.200' }}
            >
              <ShieldCheckIcon size={24} weight="duotone" aria-hidden="true" />
            </Flex>
            <Box>
              <Text
                mb={1}
                fontSize="xs"
                fontWeight="bold"
                letterSpacing="0.12em"
                color="blue.600"
                _dark={{ color: 'blue.200' }}
              >
                REVISA LOS DATOS
              </Text>
              <Heading as="h2" size="md">Confirma tu transferencia</Heading>
            </Box>
          </HStack>
        </ModalHeader>
        <ModalBody px={{ base: 5, md: 7 }} py={4}>
          {transfer && (
            <Stack spacing={5}>
              <Box
                p={5}
                borderWidth="1px"
                borderColor="blue.100"
                borderRadius="xl"
                bg="blue.50"
                _dark={{ bg: 'blue.900', borderColor: 'blue.800' }}
              >
                <Text
                  fontSize="xs"
                  fontWeight="semibold"
                  letterSpacing="0.08em"
                  color="blue.700"
                  _dark={{ color: 'blue.200' }}
                >
                  MONTO A TRANSFERIR
                </Text>
                <Text
                  mt={1}
                  fontSize={{ base: '2xl', md: '3xl' }}
                  fontWeight="bold"
                  lineHeight="short"
                  color="gray.900"
                  _dark={{ color: 'white' }}
                >
                  {currency} {transfer.value.toLocaleString('es-CO')}
                </Text>
              </Box>
              <Stack spacing={3}>
                <Detail label="Documento del destinatario" value={transfer.payeerDocument} />
                <Divider borderColor="app.border" />
                <Detail
                  label="Fecha de transferencia"
                  value={transfer.transferDate.split('-').reverse().join('/')}
                />
              </Stack>
              <Text fontSize="sm" color="app.textMuted">
                Verifica que los datos sean correctos antes de continuar.
              </Text>
            </Stack>
          )}
        </ModalBody>
        <ModalFooter
          gap={3}
          px={{ base: 5, md: 7 }}
          pt={2}
          pb={6}
          borderTopWidth="1px"
          borderColor="app.border"
        >
          <Button
            variant="ghost"
            onClick={onCancel}
            isDisabled={isSending}
            _dark={{ color: 'blue.200', _hover: { bg: 'blue.900' } }}
          >
            Editar
          </Button>
          <Button
            colorScheme="carbon"
            onClick={onConfirm}
            isLoading={isSending}
            loadingText="Enviando"
            flex={1}
            _dark={{
              bg: 'blue.300',
              color: 'gray.900',
              _hover: { bg: 'blue.200' },
              _active: { bg: 'blue.400' },
            }}
          >
            Confirmar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}