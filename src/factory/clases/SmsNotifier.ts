import { INotifier } from '../interfaces/INotifier';

export class SmsNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!this.isValidPhone(to)) {
      console.error(`Error: Número de teléfono inválido: ${to}`);
      return;
    }
    console.log(`Enviando SMS a ${to} con el mensaje: "${message}"`);
  }

  private isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }
}
