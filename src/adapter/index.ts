import { SimpleHttpClient } from './clases/SimpleHttpClient';
import { FetchAdapter } from './clases/FetchAdapter';
import { AxiosAdapter } from './clases/AxiosAdapter';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export async function runAdapter() {
  const url = 'https://jsonplaceholder.typicode.com/posts/1';

  console.log("--- Usando FetchAdapter ---");
  const fetchClient = new SimpleHttpClient(new FetchAdapter());
  try {
    const postWithFetch = await fetchClient.get<Post>(url);
    console.log("Datos recibidos:", postWithFetch);
  } catch (error) {
    console.error(error);
  }

  console.log("\n--- Usando AxiosAdapter ---");
  const axiosClient = new SimpleHttpClient(new AxiosAdapter());
  try {
    const postWithAxios = await axiosClient.get<Post>(url);
    console.log("Datos recibidos:", postWithAxios);
  } catch (error) {
    console.error(error);
  }
}