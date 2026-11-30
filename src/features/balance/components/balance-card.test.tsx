import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChakraProvider } from '@chakra-ui/react';
import { MemoryRouter } from 'react-router-dom';
import BalanceCard from './balance-card';

const setup = (isLoading = false) =>
  render(
    <ChakraProvider>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BalanceCard balance={78989.09} currency="USD" isLoading={isLoading} />
      </MemoryRouter>
    </ChakraProvider>
  );

test('muestra el saldo formateado', () => {
  setup();
  expect(screen.getByText('$78,989.09')).toBeInTheDocument();
});

test('permite ocultar y mostrar el saldo', () => {
  setup();
  userEvent.click(screen.getByRole('button', { name: 'Ocultar saldo' }));
  expect(screen.queryByText('$78,989.09')).not.toBeInTheDocument();

  userEvent.click(screen.getByRole('button', { name: 'Mostrar saldo' }));
  expect(screen.getByText('$78,989.09')).toBeInTheDocument();
});