import { INotifier } from '../interfaces/INotifier';

export class WhatsappNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!this.isValidPhone(to)) {
      console.error(`Error: Número de teléfono de WhatsApp inválido: ${to}`);
      return;
    }
    console.log(`Enviando mensaje de WhatsApp a ${to} con el mensaje: "${message}"`);
  }

  private isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?\d{10,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }
}