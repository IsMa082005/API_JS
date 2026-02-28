import BacklogRepository from '../repositories/BacklogRepository.js';
import UndoRepository from '../repositories/UndoRepository.js';
import QueueRepository from '../repositories/QueueRepository.js';
import { Task } from '../models/Task.js';

class TaskService {
    // --- Lógica del Backlog ---
    createTask(title) {
        const newTask = new Task(title);
        const savedTask = BacklogRepository.add(newTask);
        
        // Registrar en la Pila de Undo (Requisito de la tarea)
        UndoRepository.push({
            action: 'CREATE_TASK',
            description: `Se creó la tarea: "${savedTask.title}"`,
            timestamp: new Date()
        });
        
        return savedTask;
    }

    getAllTasks() {
        return BacklogRepository.findAll();
    }

    getTaskById(id) {
        return BacklogRepository.findById(id);
    }

    deleteTask(id) {
        const taskToDelete = BacklogRepository.findById(id);
        if (taskToDelete) {
            const deleted = BacklogRepository.deleteById(id);
            // Registrar en Undo
            UndoRepository.push({
                action: 'DELETE_TASK',
                description: `Se eliminó la tarea: "${taskToDelete.title}"`,
                timestamp: new Date()
            });
            return deleted;
        }
        return false;
    }

    // --- Lógica de la Pila (Undo) ---
    getUndoHistory() {
        return UndoRepository.peek();
    }

    performUndo() {
        return UndoRepository.pop();
    }

    // --- Lógica de la Cola (Processing) ---
    enqueueToProcess(taskId) {
        const task = BacklogRepository.findById(taskId);
        if (!task) return null;
        return QueueRepository.enqueue(task);
    }

    processNextTask() {
        return QueueRepository.dequeue();
    }

    getNextInQueue() {
        return QueueRepository.front();
    }
}

export default new TaskService();