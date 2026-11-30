import {
    Box,
    Button,
    Flex,
    Grid,
    GridItem,
    Heading,
    Image,
    Skeleton,
    Text,
} from '@chakra-ui/react';
import { useEffect } from 'react';
import { useBalanceStore } from 'features/balance/store/balance-store';
import TransferFlow from 'features/transfers/components/TransferFlow/transfer-flow';
import { useLocation } from 'react-router-dom';
import mascot from './assets/transferencia-asset.png';
import { PageMotion } from 'components/motion/page-motion';

const TransferPage = () => {

    const { balance, error, fetchBalance } = useBalanceStore();
    const location = useLocation();
    const transferState = location.state as { payeerDocument?: unknown } | null;
    const initialPayeerDocument =
        typeof transferState?.payeerDocument === 'string' ? transferState.payeerDocument : '';

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    if (error) {
        return (
            <Button
                onClick={fetchBalance}
                _dark={{
                    bg: 'blue.300',
                    color: 'gray.900',
                    _hover: { bg: 'blue.200' },
                    _active: { bg: 'blue.400' },
                }}
            >
                {error} Reintentar
            </Button>
        );
    }

    return (
        <PageMotion>
        {balance ? (
            <Grid
                w="full"
                maxW="container.xl"
                mx="auto"
                py={{ base: 3, lg: 6 }}
                gap={{ base: 5, lg: 8 }}
                alignItems="center"
                templateColumns={{
                    base: 'minmax(0, 1fr)',
                    lg: 'minmax(280px, 0.8fr) minmax(0, 1.2fr)',
                }}
            >
                <GridItem>
                    <Flex
                        as="aside"
                        direction={{ base: 'row', lg: 'column' }}
                        align="center"
                        justify="space-between"
                        gap={{ base: 3, lg: 5 }}
                        minH={{ base: '140px', lg: '680px' }}
                        p={{ base: 4, md: 6, lg: 8 }}
                        borderRadius="2xl"
                        bgGradient="linear(to-br, #17243a, #1d3556)"
                        color="white"
                        position="relative"
                        overflow="hidden"
                    >
                        <Box
                            position="absolute"
                            top="-80px"
                            right="-70px"
                            boxSize="230px"
                            borderRadius="full"
                            bg="blue.300"
                            opacity={0.1}
                            aria-hidden="true"
                        />
                        <Box position="relative" textAlign={{ base: 'left', lg: 'center' }}>
                            <Text
                                mb={{ base: 1, lg: 3 }}
                                fontSize="xs"
                                fontWeight="semibold"
                                letterSpacing="0.14em"
                                color="blue.200"
                            >
                                BANCO XYZ
                            </Text>
                            <Heading as="h2" size={{ base: 'sm', md: 'md', lg: 'lg' }}>
                                Transfiere con confianza
                            </Heading>
                            <Text
                                display={{ base: 'none', lg: 'block' }}
                                mt={3}
                                color="whiteAlpha.800"
                            >
                                Tu dinero llega a donde lo necesitas, de forma simple y segura.
                            </Text>
                        </Box>
                        <Image
                            src={mascot}
                            alt="Mascota de Banco XYZ enviando dinero desde su celular"
                            objectFit="contain"
                            boxSize={{ base: '105px', sm: '130px', lg: 'min(28vw, 340px)' }}
                            maxH={{ lg: '380px' }}
                            flexShrink={0}
                            position="relative"
                        />
                        <Text
                            display={{ base: 'none', lg: 'block' }}
                            position="relative"
                            fontSize="sm"
                            color="blue.100"
                            textAlign="center"
                        >
                            Estamos contigo en cada paso.
                        </Text>
                    </Flex>
                </GridItem>

                <GridItem minW={0}>
                    <TransferFlow
                        currency={balance.currency}
                        accountBalance={balance.accountBalance}
                        initialPayeerDocument={initialPayeerDocument}
                        onSuccess={fetchBalance}
                    />
                </GridItem>
            </Grid>
        ) : (
            <Box w="full" maxW="480px" mx="auto">
                <Skeleton h="300px" borderRadius="2xl" />
            </Box>
        )}
        </PageMotion>
    );
};

export default TransferPage;