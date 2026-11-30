import { Box, Button, Heading, Image, Stack, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import mascot from './assets/welcome.png';

type WelcomeIntroProps = {
  onSkip: () => void;
};

const WelcomeIntro = ({ onSkip }: WelcomeIntroProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 1.02 }}
    transition={{ duration: 0.45, ease: 'easeInOut' }}
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(145deg, #0B1220 0%, #142943 55%, #1D4567 100%)',
    }}
    role="status"
    aria-live="polite"
    aria-labelledby="welcome-title"
  >
    <Box
      position="absolute"
      top="-18%"
      left="-12%"
      boxSize={{ base: '240px', md: '420px' }}
      borderRadius="full"
      bg="blue.300"
      opacity={0.1}
      filter="blur(2px)"
      aria-hidden="true"
    />
    <Box
      position="absolute"
      right="-10%"
      bottom="-24%"
      boxSize={{ base: '280px', md: '500px' }}
      borderRadius="full"
      bg="cyan.300"
      opacity={0.08}
      aria-hidden="true"
    />

    <Stack
      position="relative"
      align="center"
      textAlign="center"
      spacing={{ base: 3, md: 4 }}
      px={6}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={mascot}
          alt="La mascota de Banco XYZ te saluda"
          objectFit="contain"
          boxSize={{ base: '200px', sm: '250px', md: '300px' }}
          filter="drop-shadow(0 18px 34px rgba(0, 0, 0, 0.24))"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
      >
        <Heading
          id="welcome-title"
          as="h1"
          color="white"
          fontSize={{ base: '2xl', sm: '3xl', md: '4xl' }}
          letterSpacing="tight"
        >
          ¡Hola! Te damos la bienvenida
        </Heading>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.55, ease: 'easeOut' }}
      >
        <Text color="whiteAlpha.800" fontSize={{ base: 'md', md: 'lg' }}>
          Tus metas empiezan aquí, en Banco XYZ.
        </Text>
      </motion.div>

      <Button
        variant="ghost"
        color="whiteAlpha.800"
        size="sm"
        mt={2}
        onClick={onSkip}
        _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
        _focusVisible={{ outline: '2px solid', outlineColor: 'blue.200' }}
      >
        Omitir bienvenida
      </Button>
    </Stack>
  </motion.div>
);

export default WelcomeIntro;
