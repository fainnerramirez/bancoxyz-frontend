import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Heading,
  Input,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ArrowRightIcon, CheckIcon } from '@phosphor-icons/react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import type { FormEvent } from 'react';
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
  const [step, setStep] = useState(1);
  const {
    register, handleSubmit, watch, getValues, trigger,
    formState: { errors },
  } = useForm<TransferFormValues>({
    defaultValues: { payeerDocument: initialPayeerDocument, transferDate: today },
  });

  const isScheduled = watch('transferDate') > today;
  const handleContinue = async () => {
    if (await trigger('payeerDocument')) setStep(2);
  };
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (step === 1) {
      event.preventDefault();
      void handleContinue();
      return;
    }

    void handleSubmit(onSubmit)(event);
  };

  return (
    <form onSubmit={handleFormSubmit} noValidate>
      <Flex align="center" mb={8} aria-label={`Paso ${step} de 2`}>
        {[1, 2].map((stepNumber) => {
          const isComplete = stepNumber < step;
          const isCurrent = stepNumber === step;

          return (
            <Flex
              key={stepNumber}
              align="center"
              flex={1}
              minW={0}
              aria-current={isCurrent ? 'step' : undefined}
            >
              <Flex
                align="center"
                justify="center"
                flexShrink={0}
                boxSize={9}
                borderRadius="full"
                bg={isComplete || isCurrent ? '#17243A' : 'gray.100'}
                color={isComplete || isCurrent ? 'white' : 'gray.500'}
                borderWidth="1px"
                borderColor={isComplete || isCurrent ? '#17243A' : 'gray.200'}
                _dark={{
                  bg: isComplete || isCurrent ? 'blue.300' : 'app.surfaceRaised',
                  color: isComplete || isCurrent ? 'gray.900' : 'gray.300',
                  borderColor: isComplete || isCurrent ? 'blue.300' : 'app.border',
                }}
              >
                {isComplete ? <CheckIcon size={16} weight="bold" /> : stepNumber}
              </Flex>
              <Box ml={3} minW={0}>
                <Text fontSize="xs" color="gray.500">
                  PASO {stepNumber}
                </Text>
                <Text
                  fontSize={{ base: 'sm', sm: 'md' }}
                  fontWeight={isCurrent ? 'bold' : 'medium'}
                  color={isCurrent ? '#17243A' : 'gray.500'}
                  _dark={{ color: isCurrent ? 'white' : 'gray.400' }}
                  noOfLines={1}
                >
                  {stepNumber === 1 ? 'Destinatario' : 'Monto y fecha'}
                </Text>
              </Box>
              {stepNumber === 1 && (
                <Box
                  flex={1}
                  h="1px"
                  mx={{ base: 2, sm: 4 }}
                  bg={isComplete ? '#17243A' : 'gray.200'}
                  _dark={{ bg: isComplete ? 'blue.300' : 'app.border' }}
                />
              )}
            </Flex>
          );
        })}
      </Flex>

      {step === 1 ? (
        <Stack spacing={6}>
          <Box>
            <Heading as="h2" size="md">
              ¿A quién le vas a transferir?
            </Heading>
            <Text mt={1} fontSize="sm" color="gray.600" _dark={{ color: 'gray.300' }}>
              Ingresa el documento de identidad del destinatario.
            </Text>
          </Box>
          <FormControl isInvalid={Boolean(errors.payeerDocument)}>
            <FormLabel>Documento del destinatario</FormLabel>
            <Input
              autoFocus
              size="lg"
              bg="white"
              _dark={{ bg: 'app.surfaceRaised' }}
              inputMode="numeric"
              placeholder="Ej. 1020304050"
              {...register('payeerDocument', {
                required: 'Ingresa el documento del destinatario',
                pattern: { value: /^\d+$/, message: 'Usa solo números' },
              })}
            />
            <FormErrorMessage>{errors.payeerDocument?.message}</FormErrorMessage>
            <FormHelperText>Verifica el número antes de continuar.</FormHelperText>
          </FormControl>
          <Button
            type="button"
            size="lg"
            onClick={handleContinue}
            rightIcon={<ArrowRightIcon aria-hidden="true" />}
            _dark={{
              bg: 'blue.300',
              color: 'gray.900',
              _hover: { bg: 'blue.200' },
              _active: { bg: 'blue.400' },
            }}
          >
            Continuar
          </Button>
        </Stack>
      ) : (
        <Stack spacing={6}>
          <Box>
            <Heading as="h2" size="md">
              Define el monto
            </Heading>
            <Text mt={1} fontSize="sm" color="gray.600" _dark={{ color: 'gray.300' }}>
              Revisa los detalles y elige cuándo quieres enviar el dinero.
            </Text>
          </Box>

          <Flex
            align="center"
            justify="space-between"
            gap={3}
            px={4}
            py={3}
            borderRadius="xl"
            bg="blue.50"
            _dark={{ bg: 'blue.900' }}
          >
            <Box minW={0}>
              <Text fontSize="xs" color="gray.600" _dark={{ color: 'blue.100' }}>
                DESTINATARIO
              </Text>
              <Text fontWeight="semibold" noOfLines={1}>
                Documento {watch('payeerDocument')}
              </Text>
            </Box>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setStep(1)}
              flexShrink={0}
              _dark={{ color: 'blue.200', _hover: { bg: 'blue.900' } }}
            >
              Cambiar
            </Button>
          </Flex>

          <FormControl isInvalid={Boolean(errors.value)}>
            <FormLabel>Valor a transferir ({currency})</FormLabel>
            <Input
              type="number"
              inputMode="decimal"
              size="lg"
              autoFocus
              bg="white"
              _dark={{ bg: 'app.surfaceRaised' }}
              min="0"
              step="0.01"
              placeholder="0"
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
            <FormHelperText>
              Disponible: {currency} {balance.toLocaleString('es-CO')}
            </FormHelperText>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.transferDate)}>
            <FormLabel>Fecha de la transferencia</FormLabel>
            <Input
              type="date"
              size="lg"
              bg="white"
              _dark={{ bg: 'app.surfaceRaised' }}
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

          <Flex gap={3} direction={{ base: 'column-reverse', sm: 'row' }}>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => setStep(1)}
              w={{ base: 'full', sm: 'auto' }}
              flex={{ base: 'none', sm: 1 }}
              _dark={{
                color: 'blue.200',
                borderColor: 'blue.300',
                _hover: { bg: 'whiteAlpha.100' },
              }}
            >
              Volver
            </Button>
            <Button
              type="submit"
              size="lg"
              w={{ base: 'full', sm: 'auto' }}
              flex={{ base: 'none', sm: 1 }}
              _dark={{
                bg: 'blue.300',
                color: 'gray.900',
                _hover: { bg: 'blue.200' },
                _active: { bg: 'blue.400' },
              }}
            >
              {isScheduled ? 'Programar transferencia' : 'Revisar transferencia'}
            </Button>
          </Flex>
        </Stack>
      )}
    </form>
  );
}