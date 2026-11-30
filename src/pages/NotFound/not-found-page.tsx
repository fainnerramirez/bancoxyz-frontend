import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
    <Stack minH="100dvh" align="center" justify="center" spacing={4} p={4} textAlign="center">
        <Heading size="2xl">404</Heading>
        <Text>No encontramos la página que buscas.</Text>
        <Button as={Link} to="/" colorScheme="carbon">
            Volver al inicio
        </Button>
    </Stack>
);

export default NotFoundPage;