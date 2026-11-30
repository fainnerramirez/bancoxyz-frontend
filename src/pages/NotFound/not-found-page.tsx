import { Box, Button, Flex, Heading, Image, Stack, Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { PageMotion } from 'components/motion/page-motion';
import mascot from './assets/not-found.png';

const NotFoundPage = () => (
  <PageMotion>
    <Flex
      minH="100dvh"
      align="center"
      justify="center"
      p={{ base: 4, md: 8 }}
      bgGradient="linear(to-br, gray.50, blue.50)"
      _dark={{ bgGradient: 'linear(to-br, #0B1220, #142239)' }}
    >
      <Flex
        w="full"
        maxW="1000px"
        direction={{ base: 'column', md: 'row' }}
        align="center"
        justify="center"
        gap={{ base: 5, md: 10 }}
        p={{ base: 6, md: 10 }}
        borderWidth="1px"
        borderColor="app.border"
        borderRadius="3xl"
        bg="app.surface"
        boxShadow="2xl"
      >
        <Image
          src={mascot}
          alt="La mascota de Banco XYZ se ha perdido en la página 404"
          objectFit="contain"
          w={{ base: 'min(100%, 300px)', md: '44%' }}
          maxH={{ base: '280px', md: '390px' }}
        />
        <Stack
          align={{ base: 'center', md: 'flex-start' }}
          spacing={4}
          maxW="420px"
          textAlign={{ base: 'center', md: 'left' }}
        >
          <Text
            px={3}
            py={1}
            borderRadius="full"
            bg="blue.50"
            color="blue.700"
            fontSize="xs"
            fontWeight="bold"
            letterSpacing="0.1em"
            _dark={{ bg: 'blue.900', color: 'blue.200' }}
          >
            ERROR 404
          </Text>
          <Box>
            <Heading as="h1" size={{ base: 'lg', md: 'xl' }}>
              Parece que tomamos un desvío
            </Heading>
            <Text mt={3} color="app.textMuted" fontSize={{ base: 'md', md: 'lg' }}>
              No encontramos la página que buscas. Volvamos a un lugar conocido.
            </Text>
          </Box>
          <Button
            as={Link}
            to="/"
            size="lg"
            colorScheme="carbon"
            _dark={{
              bg: 'blue.300',
              color: 'gray.900',
              _hover: { bg: 'blue.200' },
              _active: { bg: 'blue.400' },
            }}
          >
            Volver al inicio
          </Button>
        </Stack>
      </Flex>
    </Flex>
  </PageMotion>
);

export default NotFoundPage;