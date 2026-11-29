import { Box, Button, Flex, Heading, Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import type { Transfer } from 'features/transfers/types';

interface RecentTransfersProps {
    transfers: Transfer[];
}

const formatDate = (date: string) => date.split('-').reverse().join('/');

const RecentTransfers = ({ transfers }: RecentTransfersProps) => (
    <Box borderWidth="1px" borderRadius="xl" p={4}>
        <Flex justify="space-between" align="center" mb={2}>
            <Heading as="h2" size="sm">Últimas transferencias</Heading>
            <Button as={Link} to="/historial" variant="link">Ver todas</Button>
        </Flex>

        {transfers.length === 0 && <Text>Aún no tienes transferencias.</Text>}

        {transfers.slice(0, 5).map((transfer, index) => (
            <Flex
                key={`${transfer.payeer.document}-${index}`}
                justify="space-between" gap={4} py={3} borderTopWidth="1px"
            >
                <Box textAlign="left">
                    <Text fontWeight="medium">{transfer.payeer.name}</Text>
                    <Text fontSize="sm" color="gray.500">{formatDate(transfer.date)}</Text>
                </Box>
                <Text fontWeight="bold" whiteSpace="nowrap">
                    {transfer.currency} {transfer.value.toLocaleString('es-CO')}
                </Text>
            </Flex>
        ))}
    </Box>
);

export default RecentTransfers;