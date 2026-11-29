import { http } from "api/http"
import type { Balance } from "../types"
import { ENPOINTS } from "api/enpoints"

export const getBalance = async () => {
    const { data } = await http.get<Balance>(ENPOINTS.balance);
    // console.log("data balance: ", data)
    return data;
}