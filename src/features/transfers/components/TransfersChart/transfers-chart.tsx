import { Box, Heading, Text, useColorModeValue, useToken } from '@chakra-ui/react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Transfer } from 'features/transfers/types';
import { getMonthlyTotals } from 'features/transfers/utils/get-monthly-totals';

interface TransfersChartProps {
  transfers: Transfer[];
  currency: string;
}

const format = (value: number) => value.toLocaleString('es-CO');

export default function TransfersChart({ transfers, currency }: TransfersChartProps) {
  const [light, dark, axis] = useToken('colors', ['green.600', 'green.300', 'gray.500']);
  const barColor = useColorModeValue(light, dark);

  const today = new Date().toLocaleDateString('en-CA');
  const data = getMonthlyTotals(transfers, currency, today);

  return (
    <Box borderWidth="1px" borderRadius="xl" p={4}>
      <Heading as="h2" size="sm" mb={4}>
        Transferido por mes ({currency})
      </Heading>

      {data.length === 0 ? (
        <Text color="gray.500">Aún no hay transferencias para mostrar.</Text>
      ) : (
        <Box h="260px">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.3} />
              <XAxis dataKey="label" stroke={axis} fontSize={12} />
              <YAxis stroke={axis} fontSize={12} width={70} tickFormatter={format} />
              <Tooltip
                formatter={(value: number) => [format(value), 'Total']}
                contentStyle={{ color: '#1a202c', borderRadius: 8 }}
                cursor={{ fillOpacity: 0.1 }}
              />
              <Bar dataKey="total" fill={barColor} radius={[6, 6, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Box>
  );
}