import express from 'express';
import * as TaskController from './controllers/TaskController.js';

const app = express();
app.use(express.json()); // Para que Express entienda JSON

// Rutas de Backlog (Lista Enlazada)
app.post('/backlog/tasks', TaskController.createTask);
app.get('/backlog/tasks', TaskController.getTasks);
app.get('/backlog/tasks/:id', TaskController.getTask);
app.delete('/backlog/tasks/:id', TaskController.deleteTask);

// Rutas de Undo (Pila)
app.get('/undo/peek', TaskController.getUndoPeek);
app.delete('/undo', TaskController.undoAction);

// Rutas de Queue (Cola)
app.post('/queue', TaskController.enqueueTask);
app.delete('/queue', TaskController.dequeueTask);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 TaskFlow API corriendo en http://localhost:${PORT}`);
});