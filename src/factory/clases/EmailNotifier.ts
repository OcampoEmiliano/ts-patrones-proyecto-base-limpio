import { INotifier } from '../interfaces/INotifier';

export class EmailNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!this.isValidEmail(to)) {
      console.error(`Error: Correo electrónico inválido: ${to}`);
      return;
    }
    console.log(`Enviando correo a ${to} con el mensaje: "${message}"`);
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
