import { Button } from '@chakra-ui/react';
import {
  Document,
  Image,
  Page,
  PDFDownloadLink,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import type { TransferFormValues } from 'features/transfers/components/TransferForm/transfer-form';
import bankLogo from 'assets/images/logo-bancoxyz.png';
import successMascot from 'pages/Transfers/assets/success-transfer.png';
import errorMascot from 'assets/images/error.png';
import { getToday } from 'features/transfers/utils/get-today';

interface TransferReceiptProps {
  transfer: TransferFormValues;
  currency: string;
  status: 'success' | 'error';
  issuedAt: Date;
  failureMessage?: string;
}

const styles = StyleSheet.create({
  page: {
    padding: 38,
    fontFamily: 'Helvetica',
    color: '#17243A',
    backgroundColor: '#F5F8FC',
  },
  card: {
    padding: 28,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7E4F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5EDF5',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 48, height: 48, objectFit: 'contain' },
  bankName: { fontSize: 17, fontWeight: 700 },
  bankCaption: { marginTop: 4, fontSize: 9, color: '#64748B' },
  reference: { fontSize: 9, color: '#64748B', textAlign: 'right' },
  statusPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    padding: 18,
    borderRadius: 12,
    backgroundColor: '#F0F7FC',
  },
  statusText: { fontSize: 16, fontWeight: 700, color: '#17243A' },
  statusDescription: { marginTop: 5, maxWidth: 330, fontSize: 10, color: '#52657A', lineHeight: 1.5 },
  mascot: { width: 86, height: 86, objectFit: 'contain' },
  amountLabel: { marginTop: 26, fontSize: 10, color: '#64748B' },
  amount: { marginTop: 6, fontSize: 26, fontWeight: 700 },
  detailsTitle: { marginTop: 28, marginBottom: 8, fontSize: 11, fontWeight: 700 },
  detail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  detailLabel: { fontSize: 10, color: '#64748B' },
  detailValue: { maxWidth: 300, fontSize: 10, fontWeight: 700, textAlign: 'right' },
  footer: { marginTop: 24, fontSize: 9, color: '#64748B', lineHeight: 1.5 },
});

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('es-CO', { dateStyle: 'long' }).format(date);

const formatTransferDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return formatDate(new Date(year, month - 1, day));
};

function ReceiptDocument({
  transfer,
  currency,
  status,
  issuedAt,
  failureMessage,
}: TransferReceiptProps) {
  const mascot = status === 'success' ? successMascot : errorMascot;

  return (
    <Document title="Comprobante de transferencia - Banco XYZ" author="Banco XYZ">
      <Page size="A4" style={styles.page}>
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.brand}>
              <Image src={bankLogo} style={styles.logo} />
              <View>
                <Text style={styles.bankName}>Banco XYZ</Text>
                <Text style={styles.bankCaption}>Comprobante de transferencia</Text>
              </View>
            </View>
            <View>
              <Text style={styles.reference}>COMPROBANTE DIGITAL</Text>
              <Text style={[styles.reference, { marginTop: 5 }]}>
                Emitido el {formatDate(issuedAt)}
              </Text>
            </View>
          </View>

          <View style={styles.statusPanel}>
            <View>
              <Text style={styles.statusText}>
                {status === 'success' ? 'Transferencia exitosa' : 'Transferencia no procesada'}
              </Text>
              <Text style={styles.statusDescription}>
                {status === 'success'
                  ? 'La operación fue recibida por Banco XYZ.'
                  : failureMessage ?? 'No fue posible completar la operación.'}
              </Text>
            </View>
            <Image src={mascot} style={styles.mascot} />
          </View>

          <Text style={styles.amountLabel}>
            {transfer.transferDate > getToday()
              ? 'MONTO PROGRAMADO'
              : 'MONTO DE LA TRANSFERENCIA'}
          </Text>
          <Text style={styles.amount}>
            {currency} {transfer.value.toLocaleString('es-CO')}
          </Text>

          <Text style={styles.detailsTitle}>DETALLES DE LA OPERACIÓN</Text>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Destinatario</Text>
            <Text style={styles.detailValue}>Documento {transfer.payeerDocument}</Text>
          </View>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Fecha solicitada</Text>
            <Text style={styles.detailValue}>{formatTransferDate(transfer.transferDate)}</Text>
          </View>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>Estado</Text>
            <Text style={styles.detailValue}>
              {status === 'success' ? 'Exitosa' : 'No procesada'}
            </Text>
          </View>

          <Text style={styles.footer}>
            Este comprobante refleja el resultado informado para esta solicitud. Si tienes dudas,
            comunícate con Banco XYZ a través de nuestros canales oficiales.
          </Text>
        </View>
      </Page>
    </Document>
  );
}

export default function TransferReceipt(props: TransferReceiptProps) {
  const fileName = `comprobante-transferencia-${props.issuedAt.getTime()}.pdf`;

  return (
    <PDFDownloadLink
      document={<ReceiptDocument {...props} />}
      fileName={fileName}
      style={{ textDecoration: 'none' }}
    >
      {({ loading }) => (
        <Button
          as="span"
          size="lg"
          colorScheme={props.status === 'success' ? 'carbon' : 'blue'}
          isDisabled={loading}
          cursor={loading ? 'wait' : 'pointer'}
          _dark={{
            bg: 'blue.300',
            color: 'gray.900',
            _hover: { bg: 'blue.200' },
            _active: { bg: 'blue.400' },
          }}
        >
          {loading ? 'Preparando comprobante...' : 'Descargar comprobante PDF'}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
