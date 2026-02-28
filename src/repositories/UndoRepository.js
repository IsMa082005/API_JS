class UndoRepository {
    constructor() {
        this.stack = []; // Usaremos un array, pero solo con métodos de Pila
    }

    // Push: Registrar acción
    push(action) {
        this.stack.push(action);
        return action;
    }

    // Pop: Deshacer (eliminar y devolver la última)
    pop() {
        return this.stack.pop() || null;
    }

    // Peek: Ver la última sin borrar
    peek() {
        return this.stack[this.stack.length - 1] || null;
    }
}

export default new UndoRepository();