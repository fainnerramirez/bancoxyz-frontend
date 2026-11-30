import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Grid,
  Heading,
  Image,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ArrowsLeftRightIcon } from '@phosphor-icons/react';
import { useAuthStore } from 'features/auth/store/auth-store';
import BalanceCard from 'features/balance/components/balance-card';
import { useBalanceStore } from 'features/balance/store/balance-store';
import RecentTransfers from 'features/transfers/components/RecentTransfers/recent-transfers';
import TransfersChart from 'features/transfers/components/TransfersChart/transfers-chart';
import { useTransfers } from 'features/transfers/hook/useTransfers';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import mascot from './assets/saldo-asset.png';

const DashboardPage = () => {
  const { balance, error, isLoading: isBalanceLoading, fetchBalance } = useBalanceStore();
  const { transfers, isLoading, error: transfersError, fetchTransfers } = useTransfers();
  const userName = useAuthStore((state) => state.session?.user?.name);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return (
    <Stack spacing={{ base: 6, lg: 8 }} w="full" maxW="1440px" mx="auto">
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        minH={{ base: 'auto', md: '120px' }}
      >
        <Box>
          <Text
            color="mascot.eye"
            _dark={{ color: 'mascot.skinLight' }}
            fontWeight="semibold"
            fontSize="sm"
            mb={1}
          >
            BANCO XYZ
          </Text>
          <Heading as="h1" size={{ base: 'lg', md: 'xl' }}>
            ¡Hola, {userName || 'de nuevo'}!
          </Heading>
          <Text color="gray.500" _dark={{ color: 'gray.400' }} mt={2}>
            Aquí tienes el resumen de tus finanzas.
          </Text>
        </Box>
        <Image
          src={mascot}
          alt=""
          aria-hidden="true"
          objectFit="contain"
          display={{ base: 'none', md: 'block' }}
          boxSize={{ base: '0', md: '112px', lg: '136px' }}
          flexShrink={0}
          ml={4}
        />
      </Box>

      {error && (
        <Alert status="error" borderRadius="lg">
          <AlertIcon />
          <Text flex="1">{error}</Text>
          <Button size="sm" variant="outline" onClick={fetchBalance}>
            Reintentar
          </Button>
        </Alert>
      )}

      <Grid
        templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 0.85fr) minmax(0, 1.15fr)' }}
        gap={{ base: 5, lg: 6 }}
        alignItems="start"
      >
        <Stack spacing={4}>
          {!error || balance ? (
            <BalanceCard
              balance={balance?.accountBalance ?? 0}
              currency={balance?.currency ?? 'USD'}
              isLoading={isBalanceLoading || !balance}
            />
          ) : null}
          <Box
            borderWidth="1px"
            borderColor="mascot.furShadow"
            _dark={{ borderColor: 'mascot.skinShadow' }}
            borderRadius="xl"
            p={{ base: 4, md: 5 }}
          >
            <Text fontWeight="semibold" mb={1}>
              ¿Necesitas enviar dinero?
            </Text>
            <Text fontSize="sm" color="gray.500" _dark={{ color: 'gray.400' }} mb={4}>
              Haz una transferencia de forma rápida y segura.
            </Text>
            <Button
              as={Link}
              to="/transfer"
              bg="mascot.skin"
              color="mascot.eye"
              size="lg"
              w="full"
              minH="56px"
              leftIcon={<ArrowsLeftRightIcon size={20} aria-hidden="true" />}
              _hover={{ bg: 'mascot.skinLight' }}
              _active={{ bg: 'mascot.eye', color: 'mascot.sclera' }}
              _focusVisible={{
                outline: '3px solid',
                outlineColor: 'mascot.skinShadow',
                outlineOffset: '2px',
              }}
            >
              Hacer transferencia
            </Button>
          </Box>
        </Stack>

        {error && !balance ? (
          <Box
            borderWidth="1px"
            borderColor="mascot.furShadow"
            _dark={{ borderColor: 'mascot.skinShadow' }}
            borderRadius="xl"
            p={5}
          >
            <Text color="gray.600" _dark={{ color: 'gray.300' }}>
              El resumen de transferencias estará disponible cuando podamos consultar tu saldo.
            </Text>
            {transfersError && (
              <Alert status="error" borderRadius="lg" mt={4}>
                <AlertIcon />
                <Text flex="1">{transfersError}</Text>
                <Button size="sm" variant="outline" onClick={fetchTransfers}>
                  Reintentar
                </Button>
              </Alert>
            )}
          </Box>
        ) : isLoading || !balance ? (
          <Skeleton
            h="300px"
            borderRadius="xl"
            startColor="mascot.fur"
            endColor="mascot.furShadow"
            _dark={{ startColor: 'mascot.eye', endColor: 'mascot.skinShadow' }}
          />
        ) : transfersError ? (
          <Alert status="error" borderRadius="xl" minH="120px" alignItems="center">
            <AlertIcon />
            <Text flex="1">{transfersError}</Text>
            <Button size="sm" variant="outline" onClick={fetchTransfers}>
              Reintentar
            </Button>
          </Alert>
        ) : (
          <TransfersChart transfers={transfers} currency={balance.currency} />
        )}
      </Grid>

      {isLoading ? (
        <Skeleton
          h="220px"
          borderRadius="xl"
          startColor="mascot.fur"
          endColor="mascot.furShadow"
          _dark={{ startColor: 'mascot.eye', endColor: 'mascot.skinShadow' }}
        />
      ) : transfersError ? null : (
        <RecentTransfers transfers={transfers} />
      )}
    </Stack>
  );
};

export default DashboardPage;
