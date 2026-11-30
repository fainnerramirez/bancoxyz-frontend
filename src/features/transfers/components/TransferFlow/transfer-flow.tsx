import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Image,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ArrowsLeftRightIcon, ShieldCheckIcon } from '@phosphor-icons/react';
import { AxiosError } from 'axios';
import { useState } from 'react';
import Confetti from 'react-confetti';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import TransferConfirmModal from 'features/transfers/components/TransferConfirmModal/transfer-confirm-modal';
import TransferForm, { TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';
import TransferReceipt from 'features/transfers/components/TransferReceipt/transfer-receipt';
import { createTransfer } from 'features/transfers/services/transfer-list-service';
import { getToday } from 'features/transfers/utils/get-today';
import successTransfer from 'pages/Transfers/assets/success-transfer.png';
import errorIllustration from 'assets/images/error.png';
import { MotionCard } from 'components/motion/page-motion';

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
  const [failed, setFailed] = useState<{
    transfer: TransferFormValues;
    message: string;
    issuedAt: Date;
  } | null>(null);
  const [receiptIssuedAt, setReceiptIssuedAt] = useState<Date | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleConfirm = async () => {
    if (!draft) return;
    setIsSending(true);
    try {
      await createTransfer({ ...draft, currency });
      setCompleted(draft);
      setReceiptIssuedAt(new Date());
      setShowConfetti(true);
      setDraft(null);
      onSuccess();
    } catch (err) {
      const isInvalid = err instanceof AxiosError && err.response?.status === 400;
      const message = isInvalid
        ? 'Los datos enviados no fueron aceptados.'
        : 'No se pudo completar la transferencia.';
      setFailed({ transfer: draft, message, issuedAt: new Date() });
      setDraft(null);
      toast.error(
        isInvalid
          ? 'Revisa los datos de la transferencia.'
          : 'No pudimos completar la transferencia.'
      );
    } finally {
      setIsSending(false);
    }
  };

  if (failed) {
    return (
      <Box w="full" maxW="560px" mx="auto" py={{ base: 4, md: 8 }}>
        <MotionCard>
          <Stack
            align="center"
            spacing={5}
            textAlign="center"
            borderWidth="1px"
            borderColor="#D7E4F0"
            borderRadius="2xl"
            bg="white"
            _dark={{ borderColor: '#3B5A78', bg: 'gray.800' }}
            boxShadow="lg"
            p={{ base: 6, md: 10 }}
          >
            <Image
              src={errorIllustration}
              alt="Mascota de Banco XYZ indicando que la transferencia no se completó"
              objectFit="contain"
              boxSize={{ base: '160px', md: '190px' }}
            />
            <Box>
              <Heading as="h1" size="lg">No pudimos completar la transferencia</Heading>
              <Text mt={2} color="gray.600" _dark={{ color: 'gray.300' }}>
                {failed.message}
              </Text>
            </Box>
            <Box w="full" p={5} borderRadius="xl" bg="blue.50" _dark={{ bg: 'blue.900' }}>
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'blue.100' }}>
                Monto solicitado
              </Text>
              <Heading size="lg" mt={1}>
                {currency} {failed.transfer.value.toLocaleString('es-CO')}
              </Heading>
              <Text mt={2} fontSize="sm">
                Documento {failed.transfer.payeerDocument}
              </Text>
            </Box>
            <Stack w="full" spacing={3}>
              <TransferReceipt
                transfer={failed.transfer}
                currency={currency}
                status="error"
                issuedAt={failed.issuedAt}
                failureMessage={failed.message}
              />
              <Button
                variant="ghost"
                onClick={() => {
                  setFailed(null);
                  setDraft(null);
                }}
                _dark={{ color: 'blue.200', _hover: { bg: 'blue.900' } }}
              >
                Intentar otra transferencia
              </Button>
              <Button
                as={Link}
                to="/"
                variant="ghost"
                _dark={{ color: 'blue.200', _hover: { bg: 'blue.900' } }}
              >
                Volver al inicio
              </Button>
            </Stack>
          </Stack>
        </MotionCard>
      </Box>
    );
  }

  if (completed) {
    const isScheduled = completed.transferDate > getToday();
    return (
      <>
        {showConfetti && (
          <Confetti
            numberOfPieces={180}
            recycle={false}
            tweenDuration={2500}
            colors={['#17243A', '#68B7F2', '#98D2FC', '#EBF2F7', '#F5B7C9']}
            style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1500 }}
            onConfettiComplete={() => setShowConfetti(false)}
          />
        )}
        <Box
          w="full"
          maxW="560px"
          mx="auto"
          py={{ base: 4, md: 8 }}
          position="relative"
          zIndex={1}
        >
          <MotionCard>
          <Stack
            align="center"
            spacing={5}
            textAlign="center"
            borderWidth="1px"
            borderColor="#D7E4F0"
            borderRadius="2xl"
            bg="white"
            _dark={{ borderColor: '#3B5A78', bg: 'gray.800' }}
            boxShadow="lg"
            p={{ base: 6, md: 10 }}
          >
            <Image
              src={successTransfer}
              alt="Mascota de Banco XYZ celebrando una transferencia exitosa"
              objectFit="contain"
              boxSize={{ base: '180px', md: '220px' }}
            />
            <Box>
              <Heading as="h1" size="lg">
                {isScheduled ? '¡Transferencia programada!' : '¡Transferencia realizada!'}
              </Heading>
              <Text mt={2} color="gray.600" _dark={{ color: 'gray.300' }}>
                {isScheduled
                  ? 'Todo listo. La enviaremos en la fecha que elegiste.'
                  : 'Tu dinero va en camino al destinatario.'}
              </Text>
            </Box>
            <Box w="full" p={5} borderRadius="xl" bg="blue.50" _dark={{ bg: 'blue.900' }}>
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'blue.100' }}>
                {isScheduled ? 'Valor programado' : 'Valor enviado'}
              </Text>
              <Heading size="lg" mt={1}>
                {currency} {completed.value.toLocaleString('es-CO')}
              </Heading>
              <Text mt={2} fontSize="sm">
                Documento {completed.payeerDocument}
              </Text>
            </Box>
            <Stack w="full" spacing={3}>
              {receiptIssuedAt && (
                <TransferReceipt
                  transfer={completed}
                  currency={currency}
                  status="success"
                  issuedAt={receiptIssuedAt}
                />
              )}
              <Button
                size="lg"
                onClick={() => {
                  setShowConfetti(false);
                  setCompleted(null);
                  setReceiptIssuedAt(null);
                }}
                _dark={{
                  bg: 'blue.300',
                  color: 'gray.900',
                  _hover: { bg: 'blue.200' },
                  _active: { bg: 'blue.400' },
                }}
              >
                Hacer otra transferencia
              </Button>
              <Button
                as={Link}
                to="/"
                variant="ghost"
                _dark={{ color: 'blue.200', _hover: { bg: 'blue.900' } }}
              >
                Volver al inicio
              </Button>
            </Stack>
          </Stack>
          </MotionCard>
        </Box>
      </>
    );
  }

  return (
    <Stack spacing={{ base: 5, md: 7 }} w="full" maxW="container.md" mx="auto" py={{ base: 3, md: 6 }}>
      <MotionCard>
      <Box
        as="header"
        position="relative"
        overflow="hidden"
        borderRadius="2xl"
        bgGradient="linear(to-br, #17243a, #1d3556)"
        color="white"
        px={{ base: 5, md: 8 }}
        py={{ base: 6, md: 8 }}
      >
        <Box
          position="absolute"
          top="-100px"
          right="8%"
          boxSize="240px"
          borderRadius="full"
          bg="blue.300"
          opacity={0.1}
          aria-hidden="true"
        />
        <Flex position="relative" align="center" justify="space-between" gap={4}>
          <Box>
            <HStack mb={3} spacing={2} color="blue.200">
              <ArrowsLeftRightIcon size={18} aria-hidden="true" />
              <Text fontSize="xs" fontWeight="semibold" letterSpacing="0.14em">
                BANCO XYZ · TRANSFERENCIAS
              </Text>
            </HStack>
            <Heading as="h1" size={{ base: 'lg', md: 'xl' }}>
              Envía dinero fácil y seguro
            </Heading>
            <Text mt={2} color="whiteAlpha.800">
              Sigue los pasos para realizar tu transferencia.
            </Text>
          </Box>
          <ShieldCheckIcon
            size={42}
            weight="duotone"
            color="#98D2FC"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          />
        </Flex>
      </Box>
      </MotionCard>

      <MotionCard delay={0.06}>
      <Box
        borderWidth="1px"
        borderColor="#D7E4F0"
        borderRadius="2xl"
        bg="white"
        _dark={{ borderColor: '#3B5A78', bg: 'gray.800' }}
        boxShadow="sm"
        p={{ base: 5, md: 8 }}
      >
        <Flex
          align="center"
          justify="space-between"
          gap={4}
          mb={7}
          px={4}
          py={3}
          borderRadius="xl"
          bg="#F5F8FC"
          _dark={{ bg: 'gray.700' }}
        >
          <Box>
            <Text fontSize="xs" color="gray.600" _dark={{ color: 'gray.300' }}>
              SALDO DISPONIBLE
            </Text>
            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold" color="#17243A" _dark={{ color: 'white' }}>
              {currency} {accountBalance.toLocaleString('es-CO')}
            </Text>
          </Box>
          <ShieldCheckIcon size={26} color="#3F88C5" aria-hidden="true" />
        </Flex>

        <TransferForm
          currency={currency}
          balance={accountBalance}
          initialPayeerDocument={initialPayeerDocument}
          onSubmit={setDraft}
        />
      </Box>
      </MotionCard>

      <HStack justify="center" spacing={2} color="gray.500">
        <ShieldCheckIcon size={16} aria-hidden="true" />
        <Text fontSize="xs">Tu transferencia se procesa de forma segura</Text>
      </HStack>

      <TransferConfirmModal
        transfer={draft}
        currency={currency}
        isSending={isSending}
        onCancel={() => setDraft(null)}
        onConfirm={handleConfirm}
      />
    </Stack>
  );
}