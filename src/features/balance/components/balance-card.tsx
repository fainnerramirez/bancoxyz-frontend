import { Box, Button, Flex, IconButton, Skeleton, Text } from '@chakra-ui/react';
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import LogoApp from 'components/logo/logo-app';
import { useBalanceStore } from '../store/balance-store';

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
    <Flex
      direction="column"
      justify="space-between"
      gap={6}
      w="full"
      maxW="400px"
      minH="220px"
      p={6}
      borderRadius="2xl"
      bgGradient="linear(to-br, green.600, green.800)"
      color="white"
      boxShadow="lg"
    >
      <LogoApp iconSize="32px" />

      <Box>
        <Flex align="center" justify="space-between">
          <Text fontSize="sm">Saldo disponible {!isLoading && `(${currency})`}</Text>
          <IconButton
            size="sm"
            variant="ghost"
            color="white"
            _hover={{ bg: 'whiteAlpha.300' }}
            _active={{ bg: 'whiteAlpha.400' }}
            aria-label={isVisible ? 'Ocultar saldo' : 'Mostrar saldo'}
            icon={isVisible ? <EyeSlashIcon size={20} /> : <EyeIcon size={20} />}
            onClick={() => setIsVisible((value) => !value)}
          />
        </Flex>

        <Skeleton isLoaded={!isLoading} startColor="green.500" endColor="green.700">
          <Text fontSize={{ base: '3xl', md: '4xl' }} fontWeight="bold" wordBreak="break-word">
            {isVisible ? formatMoney(balance, currency) : '••••••'}
          </Text>
        </Skeleton>
      </Box>
    </Flex>
  );
}