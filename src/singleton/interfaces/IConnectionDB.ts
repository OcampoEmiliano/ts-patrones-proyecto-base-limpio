export interface IConexionDB {
  connect(): void;
  disconnect(): void;
  getInventoryData(): string;
}