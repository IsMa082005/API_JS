import { Node } from '../models/Task.js';

class BacklogRepository {
    constructor() {
        this.head = null; // Primer elemento de la lista
        this.size = 0;    // Contador opcional para saber cuántas tareas hay
    }

    // CREAR TAREA (Insertar al final)
    add(task) {
        const newNode = new Node(task);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
        return task;
    }

    // LISTAR TAREAS (Recorrer la lista y devolver un array para la API)
    findAll() {
        const tasks = [];
        let current = this.head;
        while (current) {
            tasks.push(current.task);
            current = current.next;
        }
        return tasks;
    }

    // BUSCAR TAREA POR ID
    findById(id) {
        let current = this.head;
        while (current) {
            if (current.task.id === id) return current.task;
            current = current.next;
        }
        return null;
    }

    // ELIMINAR TAREA POR ID
    deleteById(id) {
        if (!this.head) return false;

        // Si es el primer elemento
        if (this.head.task.id === id) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let current = this.head;
        while (current.next) {
            if (current.next.task.id === id) {
                current.next = current.next.next;
                this.size--;
                return true;
            }
            current = current.next;
        }
        return false;
    }
}

// Exportamos una única instancia (Singleton) para que los datos persistan en memoria
export default new BacklogRepository();