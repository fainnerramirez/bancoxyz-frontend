import {
  Button, Flex, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay,
  Stack, Text,
} from '@chakra-ui/react';
import type { TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';

interface TransferConfirmModalProps {
  transfer: TransferFormValues | null;
  currency: string;
  isSending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const Detail = ({ label, value }: { label: string; value: string }) => (
  <Flex justify="space-between" gap={4}>
    <Text color="gray.500">{label}</Text>
    <Text fontWeight="bold">{value}</Text>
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
    >
      <ModalOverlay />
      <ModalContent mx={4}>
        <ModalHeader>Confirma tu transferencia</ModalHeader>
        <ModalBody>
          {transfer && (
            <Stack spacing={3}>
              <Detail label="Destinatario" value={transfer.payeerDocument} />
              <Detail label="Valor" value={`${currency} ${transfer.value.toLocaleString('es-CO')}`} />
              <Detail label="Fecha" value={transfer.transferDate.split('-').reverse().join('/')} />
            </Stack>
          )}
        </ModalBody>
        <ModalFooter gap={3}>
          <Button variant="ghost" onClick={onCancel} isDisabled={isSending}>Editar</Button>
          <Button colorScheme="carbon" onClick={onConfirm} isLoading={isSending}>Confirmar</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}