import { IHttpClient } from '../interfaces/IHttpClient';

export class FetchAdapter implements IHttpClient {
  async get<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return (await response.json()) as T;
    } catch (error) {
      throw new Error(`FetchAdapter failed to fetch data from ${url}: ${error}`);
    }
  }
}
