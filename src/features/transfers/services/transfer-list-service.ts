import { ENPOINTS } from 'api/enpoints';
import { http } from 'api/http';
import type { Transfer, TransferListResponse, TransferRequest, TransferResponse } from 'features/transfers/types';
import { orderDataByDate } from '../utils/order-data-by-date';

export async function getTransfers(): Promise<Transfer[]> {
    const { data } = await http.get<TransferListResponse>(ENPOINTS.transferList);
    const orderData = orderDataByDate(data.transfers)
    // console.log("data transfer list: ", orderData)
    return orderData;
}

export async function createTransfer(transfer: TransferRequest): Promise<void> {

    const { data } = await http.post<TransferResponse>(ENPOINTS.transfer, transfer);
    // console.log("data transfer create: ", data)

    if(data.status !== "success"){
        throw new Error(data.message ?? "No se pudo realizar la transferencia.")
    }
}