import express from 'express';
import {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo
} from '../controllers/todoController.js';

const router = express.Router();

// Get all todos with pagination
router.get('/', getTodos);

// Get single todo
router.get('/:id', getTodoById);

// Create new todo
router.post('/', createTodo);

// Update todo
router.put('/:id', updateTodo);

// Delete todo
router.delete('/:id', deleteTodo);

// Toggle todo completion
router.patch('/:id/toggle', toggleTodo);

export default router;
