import { Professor } from "./clases/Professor";
import { Student } from "./clases/Student";

export function runObserver(): void {

  const professor = new Professor();


  const student1 = new Student("Alicia");
  const student2 = new Student("Jose");
  const student3 = new Student("Carlos");

  console.log("--- Suscripciones ---");

  professor.subscribe(student1);
  professor.subscribe(student2);
  professor.subscribe(student3);

  console.log("\n--- Primera Publicación ---");

  professor.publish("tp1 Algoritmos - se entrega Viernes 18:00");

  console.log("\n--- Baja de Suscripción ---");

  professor.unsubscribe(student3);

  console.log("\n--- Segunda Publicación ---");

  professor.publish("tp2 Patrones - se entrega Martes 18:00");
}