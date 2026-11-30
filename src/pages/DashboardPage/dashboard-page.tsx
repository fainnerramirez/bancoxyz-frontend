import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Image,
  Link as ChakraLink,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { useAuthStore } from 'features/auth/store/auth-store';
import BalanceCard from 'features/balance/components/balance-card';
import { useBalanceStore } from 'features/balance/store/balance-store';
import TransfersChart from 'features/transfers/components/TransfersChart/transfers-chart';
import TransfersOverview from 'features/transfers/components/TransfersOverview/transfers-overview';
import { useTransfers } from 'features/transfers/hook/useTransfers';
import { useEffect } from 'react';
import mascot from './assets/saldo-asset.png';
import { MotionCard, PageMotion } from 'components/motion/page-motion';

const DashboardPage = () => {
  const { balance, error, isLoading: isBalanceLoading, fetchBalance } = useBalanceStore();
  const { transfers, isLoading, error: transfersError, fetchTransfers } = useTransfers();
  const userName = useAuthStore((state) => state.session?.user?.name);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return (
    <PageMotion>
    <Stack spacing={0} w="full" maxW="container.xl" mx="auto">
      <Box
        as="header"
        position="relative"
        overflow="hidden"
        borderRadius="2xl"
        bgGradient="linear(to-br, #17243a, #1d3556)"
        color="white"
        px={{ base: 5, md: 8 }}
        pt={{ base: 6, md: 8 }}
        pb={5}
      >
        <Box
          position="absolute"
          top="-120px"
          right="-50px"
          boxSize="300px"
          borderRadius="full"
          bg="blue.300"
          opacity={0.12}
          aria-hidden="true"
        />
        <Flex
          position="relative"
          zIndex={1}
          align="center"
          justify="space-between"
          minH={{ base: '150px', md: '170px' }}
          gap={4}
        >
          <Box>
            <Text
              color="blue.200"
              fontWeight="semibold"
              fontSize="xs"
              letterSpacing="0.14em"
              mb={2}
            >
              BANCO XYZ · PANEL FINANCIERO
            </Text>
            <Heading as="h1" size={{ base: 'lg', md: 'xl' }}>
              ¡Hola, {userName || 'de nuevo'}!
            </Heading>
            <Text color="whiteAlpha.800" mt={2}>
              Aquí tienes el resumen de tus finanzas.
            </Text>
          </Box>
          <Image
            src={mascot}
            alt=""
            aria-hidden="true"
            objectFit="contain"
            display={{ base: 'none', md: 'block' }}
            boxSize={{ md: '140px', lg: '176px' }}
            flexShrink={0}
          />
        </Flex>

        <Flex
          as="nav"
          aria-label="Secciones del panel"
          position="relative"
          zIndex={20}
          gap={{ base: 6, md: 8 }}
          mt={5}
          pt={4}
          overflowX="auto"
          borderTopWidth="1px"
          borderColor="whiteAlpha.200"
          whiteSpace="nowrap"
        >
          {[
            ['Resumen', '#resumen'],
            ['Transferencias', '#transferencias'],
            ['Movimientos', '#movimientos'],
            ['Destinatarios', '#destinatarios'],
          ].map(([label, href], index) => (
            <ChakraLink
              key={href}
              href={href}
              flexShrink={0}
              pb={2}
              borderBottomWidth="2px"
              borderColor={index === 0 ? 'blue.300' : 'transparent'}
              color={index === 0 ? 'white' : 'whiteAlpha.700'}
              fontSize="sm"
              _hover={{ color: 'white', textDecoration: 'none' }}
              _focusVisible={{ outline: '2px solid', outlineColor: 'blue.200' }}
            >
              {label}
            </ChakraLink>
          ))}
        </Flex>

        {error && (
          <Alert status="error" borderRadius="lg" mt={4} color="red.800">
            <AlertIcon />
            <Text flex="1">{error}</Text>
            <Button size="sm" variant="outline" onClick={fetchBalance}>
              Reintentar
            </Button>
          </Alert>
        )}
      </Box>

      <Grid
        id="resumen"
        templateColumns={{
          base: 'minmax(0, 1fr)',
          lg: error && !balance ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))',
        }}
        templateAreas={{
          base: error && !balance ? '"transferencias"' : '"transferencias" "saldo"',
          lg: error && !balance ? '"transferencias"' : '"saldo transferencias"',
        }}
        gap={{ base: 5, lg: 6 }}
        alignItems="stretch"
        position="relative"
        mt={{ base: -3, lg: -4 }}
        mb={{ base: 6, lg: 8 }}
      >
        {!error || balance ? (
          <Box gridArea="saldo">
            <BalanceCard
              balance={balance?.accountBalance ?? 0}
              currency={balance?.currency ?? 'USD'}
              isLoading={isBalanceLoading || !balance}
            />
          </Box>
        ) : null}

        <Box
          id="transferencias"
          minW={0}
          gridArea="transferencias"
          gridColumn={error && !balance ? { lg: '1 / -1' } : undefined}
        >
          {error && !balance ? (
            <Box
              borderWidth="1px"
              borderColor="mascot.furShadow"
              _dark={{ borderColor: 'mascot.skinShadow' }}
              borderRadius="2xl"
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
              borderRadius="2xl"
              startColor="mascot.fur"
              endColor="mascot.furShadow"
              _dark={{ startColor: 'mascot.eye', endColor: 'mascot.skinShadow' }}
            />
          ) : transfersError ? (
            <Alert status="error" borderRadius="2xl" minH="120px" alignItems="center">
              <AlertIcon />
              <Text flex="1">{transfersError}</Text>
              <Button size="sm" variant="outline" onClick={fetchTransfers}>
                Reintentar
              </Button>
            </Alert>
          ) : (
            <TransfersChart transfers={transfers} currency={balance.currency} />
          )}
        </Box>
      </Grid>

      <Box id="movimientos">
        {isLoading ? (
          <Skeleton
            h="220px"
            borderRadius="2xl"
            startColor="mascot.fur"
            endColor="mascot.furShadow"
            _dark={{ startColor: 'mascot.eye', endColor: 'mascot.skinShadow' }}
          />
        ) : transfersError ? null : (
          <TransfersOverview transfers={transfers} />
        )}
      </Box>
    </Stack>
    </PageMotion>
  );
};

export default DashboardPage;
