import { http } from "api/http"
import type { CredentialsValue, Session } from "../types"
import { ENPOINTS } from "api/enpoints"

export const login = async (formValues: CredentialsValue) => {
    const { data } = await http.post<Session>(ENPOINTS.login, formValues);
    // console.log("data login: ", data)
    return data;
}