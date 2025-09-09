import { IPublisher } from "../interfaces/IPublisher";
import { ISubscriber } from "../interfaces/ISubscriber";

export class Professor implements IPublisher {
  private subscribers: ISubscriber[] = [];

  subscribe(subscriber: ISubscriber): void {
  
    this.subscribers.push(subscriber);
    console.log("¡Un nuevo estudiante se unió a la clase!");
  }

  unsubscribe(subscriber: ISubscriber): void {

    this.subscribers = this.subscribers.filter(
      (sub) => sub !== subscriber
    );
    console.log("¡Un estudiante salió de la clase!");
  }

  publish(message: string): void {

    console.log("\nProfesor: nueva tarea");
    this.subscribers.forEach((subscriber) => {
      subscriber.update(message);
    });
  }
}
