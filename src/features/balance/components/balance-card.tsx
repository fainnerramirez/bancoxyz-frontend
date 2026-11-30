import { Box, Button, Flex, IconButton, Skeleton, Text } from '@chakra-ui/react';
import { ArrowsLeftRightIcon, EyeIcon, EyeSlashIcon, WifiHighIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionCard } from 'components/motion/page-motion';

interface BalanceCardProps {
  balance: number;
  currency: string;
  isLoading?: boolean;
}

const formatMoney = (value: number, currency: string) => {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString('en-US')}`;
  }
};

export default function BalanceCard({ balance, currency, isLoading = false }: BalanceCardProps) {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <MotionCard>
    <Flex direction="column" gap={4} w="full" maxW="full">
      <Flex
        direction="column"
        justify="space-between"
        position="relative"
        overflow="hidden"
        minH={{ base: '260px', lg: '300px' }}
        p={{ base: 5, md: 6 }}
        borderRadius="2xl"
        bgGradient="linear(to-br, #14385B, #1D5A8A)"
        color="white"
        boxShadow="xl"
      >
        <Box
          position="absolute"
          top="-90px"
          right="-55px"
          boxSize="210px"
          borderRadius="full"
          bg="whiteAlpha.100"
          aria-hidden="true"
        />
        <Box
          position="absolute"
          bottom="-115px"
          right="90px"
          boxSize="180px"
          borderRadius="full"
          bg="blue.300"
          opacity={0.12}
          aria-hidden="true"
        />

        <Flex position="relative" align="flex-start" justify="space-between">
          <Box>
            <Text fontSize="sm" fontWeight="bold" letterSpacing="0.14em">
              BANCO XYZ
            </Text>
            <Text fontSize="xs" color="whiteAlpha.700" mt={1} letterSpacing="0.12em">
              TARJETA DE DÉBITO
            </Text>
          </Box>
          <WifiHighIcon size={24} weight="light" aria-hidden="true" />
        </Flex>

        <Box position="relative" mt={5}>
          <Flex align="center" justify="space-between">
            <Box
              w="46px"
              h="34px"
              borderRadius="md"
              borderWidth="1px"
              borderColor="whiteAlpha.500"
              bgGradient="linear(to-br, #F5D98B, #C79B45)"
              aria-hidden="true"
            />
            <IconButton
              size="sm"
              variant="ghost"
              color="white"
              _hover={{ bg: 'whiteAlpha.200' }}
              _active={{ bg: 'whiteAlpha.300' }}
              aria-label={isVisible ? 'Ocultar saldo' : 'Mostrar saldo'}
              icon={isVisible ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
              onClick={() => setIsVisible((value) => !value)}
            />
          </Flex>
          <Text fontSize="sm" color="whiteAlpha.800" mt={5}>
            Saldo disponible
          </Text>
          <Skeleton isLoaded={!isLoading} startColor="whiteAlpha.300" endColor="whiteAlpha.500">
            <Text
              fontSize={{ base: '3xl', md: '4xl' }}
              fontWeight="bold"
              wordBreak="break-word"
              mt={1}
            >
              {isVisible ? formatMoney(balance, currency) : '••••••'}
            </Text>
          </Skeleton>
        </Box>

        <Flex position="relative" justify="space-between" align="flex-end" mt={5}>
          <Box>
            <Text fontSize="xs" color="whiteAlpha.700" letterSpacing="0.1em">
              CUENTA PRINCIPAL
            </Text>
            {!isLoading && (
              <Text fontSize="sm" fontWeight="medium" mt={1}>
                {currency}
              </Text>
            )}
          </Box>
          <Text fontSize="lg" fontWeight="bold" letterSpacing="0.08em">
            XYZ
          </Text>
        </Flex>
      </Flex>

      <Button
        as={Link}
        to="/transfer"
        size="lg"
        w="full"
        minH="52px"
        borderRadius="xl"
        bg="#17243A"
        color="white"
        leftIcon={<ArrowsLeftRightIcon size={20} aria-hidden="true" />}
        _hover={{ bg: '#243D5C' }}
        _active={{ bg: '#102033' }}
        _focusVisible={{
          outline: '3px solid',
          outlineColor: '#3B82F6',
          outlineOffset: '2px',
        }}
      >
        Hacer transferencia
      </Button>
    </Flex>
    </MotionCard>
  );
}