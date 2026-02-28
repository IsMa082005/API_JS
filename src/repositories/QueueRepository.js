class QueueRepository {
    constructor() {
        this.queue = [];
    }

    // Enqueue: Poner en la fila
    enqueue(item) {
        this.queue.push(item);
        return item;
    }

    // Dequeue: Atender (sacar el primero)
    dequeue() {
        return this.queue.shift() || null;
    }

    // Front: Ver quién sigue
    front() {
        return this.queue || null;
    }
}

export default new QueueRepository();