import TaskService from '../services/TaskService.js';

export const createTask = (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: "El título es requerido" });
    
    const newTask = TaskService.createTask(title);
    res.status(201).json(newTask);
};

export const getTasks = (req, res) => {
    const tasks = TaskService.getAllTasks();
    res.status(200).json(tasks);
};

export const getTask = (req, res) => {
    const task = TaskService.getTaskById(req.params.id);
    if (!task) return res.status(404).json({ error: "Tarea no encontrada" });
    res.status(200).json(task);
};

export const deleteTask = (req, res) => {
    const deleted = TaskService.deleteTask(req.params.id);
    if (!deleted) return res.status(404).json({ error: "No se pudo eliminar" });
    res.status(204).send(); // 204 No Content para eliminaciones exitosas
};

// --- Controladores de Undo y Queue ---
export const getUndoPeek = (req, res) => {
    const lastAction = TaskService.getUndoHistory();
    res.json(lastAction || { message: "No hay acciones" });
};

export const undoAction = (req, res) => {
    const action = TaskService.performUndo();
    res.status(200).json(action || { message: "Nada que deshacer" });
};

export const enqueueTask = (req, res) => {
    const { taskId } = req.body;
    const item = TaskService.enqueueToProcess(taskId);
    if (!item) return res.status(404).json({ error: "Tarea no encontrada para encolar" });
    res.status(201).json(item);
};

export const dequeueTask = (req, res) => {
    const task = TaskService.processNextTask();
    res.status(200).json(task || { message: "Cola vacía" });
};