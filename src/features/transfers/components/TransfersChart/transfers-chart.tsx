import { Box, Heading, Text, useColorModeValue } from '@chakra-ui/react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Transfer } from 'features/transfers/types';
import { getMonthlyTotals } from 'features/transfers/utils/get-monthly-totals';
import { MotionCard } from 'components/motion/page-motion';

interface TransfersChartProps {
  transfers: Transfer[];
  currency: string;
}

const format = (value: number) => value.toLocaleString('es-CO');

export default function TransfersChart({ transfers, currency }: TransfersChartProps) {
  const barColor = useColorModeValue('#3B82F6', '#60A5FA');
  const axisColor = useColorModeValue('#64748B', '#BFDBFE');
  const tooltipBackground = useColorModeValue('#17243A', '#1D3556');
  const tooltipColor = '#FFFFFF';

  const today = new Date().toLocaleDateString('en-CA');
  const data = getMonthlyTotals(transfers, currency, today);

  return (
    <MotionCard>
    <Box
      position="relative"
      zIndex={10}
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="2xl"
      p={{ base: 4, md: 5 }}
      bg="white"
      _dark={{ borderColor: 'app.border', bg: 'app.surface' }}
    >
      <Heading as="h2" size="sm" mb={4}>
        Transferido por mes ({currency})
      </Heading>

      {data.length === 0 ? (
        <Text color="gray.500" _dark={{ color: 'app.textMuted' }}>Aún no hay transferencias para mostrar.</Text>
      ) : (
        <Box h="260px">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.3} />
              <XAxis dataKey="label" stroke={axisColor} fontSize={12} />
              <YAxis stroke={axisColor} fontSize={12} width={70} tickFormatter={format} />
              <Tooltip
                formatter={(value: number) => [format(value), 'Total']}
                contentStyle={{
                  color: tooltipColor,
                  backgroundColor: tooltipBackground,
                  borderColor: axisColor,
                  borderRadius: 8,
                }}
                cursor={{ fillOpacity: 0.1 }}
              />
              <Bar dataKey="total" fill={barColor} radius={[6, 6, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Box>
    </MotionCard>
  );
}