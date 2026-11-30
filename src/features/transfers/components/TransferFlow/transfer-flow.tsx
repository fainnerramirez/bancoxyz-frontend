import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import { AxiosError } from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import TransferConfirmModal from 'features/transfers/components/TransferConfirmModal/transfer-confirm-modal';
import TransferForm, { TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';
import { createTransfer } from 'features/transfers/services/transfer-list-service';
import { getToday } from 'features/transfers/utils/get-today';

interface TransferFlowProps {
  currency: string;
  accountBalance: number;
  initialPayeerDocument?: string;
  onSuccess: () => void;
}

export default function TransferFlow({
  currency,
  accountBalance,
  initialPayeerDocument,
  onSuccess,
}: TransferFlowProps) {
  const [draft, setDraft] = useState<TransferFormValues | null>(null);
  const [completed, setCompleted] = useState<TransferFormValues | null>(null);
  const [isSending, setIsSending] = useState(false);

  const handleConfirm = async () => {
    if (!draft) return;
    setIsSending(true);
    try {
      await createTransfer({ ...draft, currency });
      setCompleted(draft);
      setDraft(null);
      onSuccess();
    } catch (err) {
      const isInvalid = err instanceof AxiosError && err.response?.status === 400;
      toast.error(
        isInvalid
          ? 'Revisa los datos de la transferencia.'
          : 'No pudimos completar la transferencia.'
      );
    } finally {
      setIsSending(false);
    }
  };

  if (completed) {
    const isScheduled = completed.transferDate > getToday();
    return (
      <Stack spacing={4} textAlign="center">
        <Heading size="lg">
          {isScheduled ? '¡Transferencia programada!' : '¡Transferencia realizada!'}
        </Heading>
        <Text>
          {currency} {completed.value.toLocaleString('es-CO')} al documento {completed.payeerDocument}
        </Text>
        <Button colorScheme="carbon" onClick={() => setCompleted(null)}>
          Hacer otra transferencia
        </Button>
        <Button as={Link} to="/" variant="ghost">Volver al inicio</Button>
      </Stack>
    );
  }

  return (
    <>
      <Heading size="lg" mb={6}>Nueva transferencia</Heading>
      <TransferForm
        currency={currency}
        balance={accountBalance}
        initialPayeerDocument={initialPayeerDocument}
        onSubmit={setDraft}
      />
      <TransferConfirmModal
        transfer={draft}
        currency={currency}
        isSending={isSending}
        onCancel={() => setDraft(null)}
        onConfirm={handleConfirm}
      />
    </>
  );
}