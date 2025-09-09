import { ConexionDB } from "./clases/ConnectionDB";

export function runSingleton() {
// Cliente 1 solicita la conexión a la base de datos.
const dbClient1 = ConexionDB.getInstance();
console.log("Cliente 1 solicita la conexión.");
dbClient1.connect();

// Cliente 2, en otra parte de la aplicación, solicita la conexión.
const dbClient2 = ConexionDB.getInstance();
console.log("\nCliente 2 solicita la conexión.");
dbClient2.connect(); // No se creará una nueva conexión.

// Verificamos si ambas variables son la misma instancia.
console.log(
  "\n¿Las dos variables de cliente apuntan a la misma instancia?",
  dbClient1 === dbClient2
);

// Ambos clientes pueden usar la única conexión.
console.log("\nCliente 1:", dbClient1.getInventoryData());
console.log("Cliente 2:", dbClient2.getInventoryData());

// Desconectamos la base de datos a través de una de las variables.
console.log("\nCliente 1 desconecta la base de datos.");
dbClient1.disconnect();

// Intentamos acceder de nuevo desde el segundo cliente.
console.log("\nCliente 2 intenta obtener datos después de la desconexión.");
console.log("Cliente 2:", dbClient2.getInventoryData());

// Intentamos desconectar de nuevo.
console.log("\nCliente 2 intenta desconectar la base de datos de nuevo.");
dbClient2.disconnect();
}