import {
  Button, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, Stack,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { getToday } from 'features/transfers/utils/get-today';

export interface TransferFormValues {
  payeerDocument: string;
  value: number;
  transferDate: string;
}

interface TransferFormProps {
  currency: string;
  balance: number;
  initialPayeerDocument?: string;
  onSubmit: (values: TransferFormValues) => void;
}

export default function TransferForm({
  currency,
  balance,
  initialPayeerDocument = '',
  onSubmit,
}: TransferFormProps) {
  const today = getToday();
  const {
    register, handleSubmit, watch, getValues,
    formState: { errors },
  } = useForm<TransferFormValues>({
    defaultValues: { payeerDocument: initialPayeerDocument, transferDate: today },
  });

  const isScheduled = watch('transferDate') > today;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack spacing={4}>
        <FormControl isInvalid={Boolean(errors.payeerDocument)}>
          <FormLabel>Documento del destinatario</FormLabel>
          <Input
            inputMode="numeric"
            {...register('payeerDocument', {
              required: 'Ingresa el documento del destinatario',
              pattern: { value: /^\d+$/, message: 'Usa solo números' },
            })}
          />
          <FormErrorMessage>{errors.payeerDocument?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={Boolean(errors.value)}>
          <FormLabel>Valor ({currency})</FormLabel>
          <Input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            {...register('value', {
              valueAsNumber: true,
              validate: (value) => {
                if (!(value > 0)) return 'Ingresa un valor mayor que 0';
                if (getValues('transferDate') === today && value > balance) {
                  return 'El valor supera tu saldo disponible';
                }
                return true;
              },
            })}
          />
          <FormErrorMessage>{errors.value?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={Boolean(errors.transferDate)}>
          <FormLabel>Fecha de la transferencia</FormLabel>
          <Input
            type="date"
            min={today}
            {...register('transferDate', {
              required: 'Elige una fecha',
              validate: (date) => date >= today || 'La fecha no puede ser anterior a hoy',
              deps: ['value'],
            })}
          />
          {errors.transferDate ? (
            <FormErrorMessage>{errors.transferDate.message}</FormErrorMessage>
          ) : (
            <FormHelperText>Elige una fecha futura para programarla.</FormHelperText>
          )}
        </FormControl>

        <Button type="submit" colorScheme="carbon">
          {isScheduled ? 'Programar transferencia' : 'Continuar'}
        </Button>
      </Stack>
    </form>
  );
}