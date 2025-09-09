import axios from 'axios';
import { IHttpClient } from '../interfaces/IHttpClient';

export class AxiosAdapter implements IHttpClient {
  async get<T>(url: string): Promise<T> {
    try {
      const response = await axios.get(url);
      return response.data as T;
    } catch (error) {
      throw new Error(`AxiosAdapter failed to fetch data from ${url}: ${error}`);
    }
  }
}
