import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { ClockCounterClockwiseIcon } from '@phosphor-icons/react';
import TransferHistory from 'features/transfers/components/TransferHistory/transfer-history';
import { useTransfers } from 'features/transfers/hook/useTransfers';
import mascot from './assets/history-asset.png';
import { MotionCard, PageMotion } from 'components/motion/page-motion';

const HistoryPage = () => {
  const { transfers, isLoading, error, fetchTransfers } = useTransfers();

  return (
    <PageMotion>
    <Stack spacing={{ base: 5, md: 7 }} w="full" maxW="container.xl" mx="auto">
      <MotionCard delay={0.08}>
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
          top="-110px"
          right="10%"
          boxSize="260px"
          borderRadius="full"
          bg="blue.300"
          opacity={0.1}
          aria-hidden="true"
        />
        <Flex
          position="relative"
          align="center"
          justify="space-between"
          minH={{ base: '130px', md: '160px' }}
          gap={4}
        >
          <Box maxW="2xl">
            <Flex align="center" gap={2} mb={3} color="blue.200">
              <ClockCounterClockwiseIcon size={18} aria-hidden="true" />
              <Text fontSize="xs" fontWeight="semibold" letterSpacing="0.14em">
                BANCO XYZ · TUS MOVIMIENTOS
              </Text>
            </Flex>
            <Heading as="h1" size={{ base: 'lg', md: 'xl' }}>
              Historial de transferencias
            </Heading>
            <Text mt={2} color="whiteAlpha.800">
              Revisa tus movimientos y encuentra cada transferencia fácilmente.
            </Text>
          </Box>
          <Image
            src={mascot}
            alt=""
            aria-hidden="true"
            objectFit="contain"
            boxSize={{ base: '90px', sm: '120px', md: '160px' }}
            flexShrink={0}
          />
        </Flex>
      </Box>

      <Box
        borderWidth="1px"
        borderColor="#D7E4F0"
        borderRadius="2xl"
        bg="white"
        _dark={{ borderColor: 'app.border', bg: 'app.surface' }}
        boxShadow="sm"
        p={{ base: 4, md: 6 }}
      >
        <Flex
          align={{ base: 'flex-start', sm: 'center' }}
          justify="space-between"
          gap={3}
          mb={5}
        >
          <Box>
            <Heading as="h2" size="md">
              Todos tus movimientos
            </Heading>
            <Text mt={1} fontSize="sm" color="gray.600" _dark={{ color: 'gray.300' }}>
              Filtra por destinatario, valor o fecha.
            </Text>
          </Box>
          {!isLoading && !error && (
            <Text
              flexShrink={0}
              px={3}
              py={1.5}
              borderRadius="full"
              bg="blue.50"
              color="blue.800"
              fontSize="sm"
              fontWeight="semibold"
              _dark={{ bg: 'blue.900', color: 'blue.100' }}
            >
              {transfers.length} {transfers.length === 1 ? 'transferencia' : 'transferencias'}
            </Text>
          )}
        </Flex>

        {isLoading ? (
          <Skeleton
            h="260px"
            borderRadius="xl"
            startColor="mascot.fur"
            endColor="mascot.furShadow"
            _dark={{ startColor: 'gray.700', endColor: 'gray.600' }}
          />
        ) : error ? (
          <Alert status="error" borderRadius="xl" alignItems="center">
            <AlertIcon />
            <Text flex="1">{error}</Text>
            <Button size="sm" variant="outline" onClick={fetchTransfers}>
              Reintentar
            </Button>
          </Alert>
        ) : (
          <TransferHistory transfers={transfers} />
        )}
      </Box>
      </MotionCard>
    </Stack>
    </PageMotion>
  );
};

export default HistoryPage;