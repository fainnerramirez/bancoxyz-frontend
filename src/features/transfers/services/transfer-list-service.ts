import { ENPOINTS } from 'api/enpoints';
import { http } from 'api/http';
import type { Transfer, TransferListResponse, TransferRequest } from 'features/transfers/types';
import { orderDataByDate } from '../utils/order-data-by-date';

export async function getTransfers(): Promise<Transfer[]> {
    const { data } = await http.get<TransferListResponse>(ENPOINTS.transferList);
    const orderData = orderDataByDate(data.transfers)
    console.log("data transfer list: ", orderData)
    return orderData;
}

// export async function createTransfer(transfer: TransferRequest): Promise<void> {

//     const { data } = await http.post<TransferListResponse>(ENPOINTS.transfer, transfer);

//     if (data !== 'success') {
//         throw new Error('La transferencia no se pudo completar.');
//     }
// }