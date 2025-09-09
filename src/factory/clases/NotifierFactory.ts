import { INotifier } from '../interfaces/INotifier';
import { Channel } from '../channel';
import { EmailNotifier } from './EmailNotifier';
import { SmsNotifier } from './SmsNotifier';
import { WhatsappNotifier } from './WhatsappNotifier';

export class NotifierFactory {
  public static create(channel: Channel): INotifier {
    switch (channel) {
      case "email":
        return new EmailNotifier();
      case "sms":
        return new SmsNotifier();
      case "whatsapp":
        return new WhatsappNotifier();
      default:
        throw new Error("Canal de notificación no soportado.");
    }
  }
}
