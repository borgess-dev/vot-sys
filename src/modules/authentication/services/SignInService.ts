import type { AxiosRequestConfig, AxiosResponse } from "axios";
import type { SignInRequest, SignInResponse } from "../types/AuthAPITypes";
import tallyAPI from "../../core/api/tally";

export async function signInService(credentials: SignInRequest, config?: AxiosRequestConfig): Promise<AxiosResponse<SignInResponse>> {
  return tallyAPI.post('/v1/auth/signin', credentials, {...config});
}
