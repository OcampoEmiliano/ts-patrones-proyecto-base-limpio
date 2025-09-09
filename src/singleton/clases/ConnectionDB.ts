import { IConexionDB } from "../interfaces/IConnectionDB";

export class ConexionDB implements IConexionDB {
 
  private static instance: ConexionDB;

  private host: string = "localhost";
  private port: number = 5432;
  private user: string = "admin_inventario";
  private isConnected: boolean = false;

  private constructor() {
    console.log("Creando la única instancia de ConexionDB...");
  }


  public static getInstance(): ConexionDB {
    if (!ConexionDB.instance) {
      ConexionDB.instance = new ConexionDB();
    }
    return ConexionDB.instance;
  }

  public connect(): void {
    if (!this.isConnected) {
      console.log(
        `Conectando a la base de datos de inventario en ${this.host}:${this.port} como usuario ${this.user}...`
      );
      this.isConnected = true;
    } else {
      console.log("Ya existe una conexión activa a la base de datos.");
    }
  }

  public disconnect(): void {
    if (this.isConnected) {
      console.log("Desconectando de la base de datos de inventario...");
      this.isConnected = false;
    } else {
      console.log("No hay una conexión activa para desconectar.");
    }
  }
  
  public getInventoryData(): string {
    if (!this.isConnected) {
      return "Error: No se pudo obtener el inventario. La base de datos no está conectada.";
    }
    return "Datos del inventario obtenidos correctamente.";
  }
}