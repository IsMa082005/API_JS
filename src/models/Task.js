import { v4 as uuidv4 } from 'uuid';

// 1. La entidad que pide el ejercicio (id, title, createdAt)
export class Task {
    constructor(title) {
        this.id = uuidv4(); // Genera un ID único automáticamente
        this.title = title;
        this.createdAt = new Date();
    }
}

// 2. El Nodo para la Lista Enlazada
export class Node {
    constructor(task) {
        this.task = task; // El dato (la tarea)
        this.next = null; // El puntero al siguiente nodo
    }
}