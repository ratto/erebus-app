import axios, { type AxiosInstance } from 'axios'

/** Creates the Axios instance used by the Gateways to call the API at `baseURL`. */
export function createHttpClient(baseURL: string): AxiosInstance {
  return axios.create({ baseURL })
}
