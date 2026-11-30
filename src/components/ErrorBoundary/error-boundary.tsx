import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <Stack role="alert" align="center" spacing={4} py={16} px={4} textAlign="center">
        <Heading size="lg">Algo salió mal</Heading>
        <Text>No pudimos mostrar esta pantalla.</Text>
        <Button colorScheme="carbon" onClick={() => window.location.reload()}>
          Recargar
        </Button>
      </Stack>
    );
  }
}

export default ErrorBoundary;