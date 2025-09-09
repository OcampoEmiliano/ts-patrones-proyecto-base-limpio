import { NotifierFactory } from './clases/NotifierFactory';
import { Channel } from './channel';

export function runFactory() {
  const emailNotifier = NotifierFactory.create("email" as Channel);
  emailNotifier.send("test@example.com", "¡Hola desde el patrón Factory!");

  const smsNotifier = NotifierFactory.create("sms" as Channel);
  smsNotifier.send("+1234567890", "¡Hola desde el patrón Factory!");

  const whatsappNotifier = NotifierFactory.create("whatsapp" as Channel);
  whatsappNotifier.send("1122334455", "¡Hola desde el patrón Factory!");

  // Intentando enviar un correo a un formato inválido.
  console.log("\n--- Validaciones ---");
  emailNotifier.send("invalid-email", "Este mensaje no se enviará.");

  // Intentando crear un canal no soportado.
  try {
    NotifierFactory.create("telegram" as Channel);
  } catch (error: any) {
    console.error(`Error al crear notificador: ${error.message}`);
  }
}