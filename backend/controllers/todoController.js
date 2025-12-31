import Todo from '../models/Todo.js';

// Get all todos with pagination
export const getTodos = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Optional filters
        const filter = {};
        if (req.query.completed !== undefined) {
            filter.completed = req.query.completed === 'true';
        }
        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        const todos = await Todo.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Todo.countDocuments(filter);

        res.status(200).json({
            success: true,
            data: todos,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: limit
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching todos',
            error: error.message
        });
    }
};

// Get single todo by ID
export const getTodoById = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        res.status(200).json({
            success: true,
            data: todo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching todo',
            error: error.message
        });
    }
};

// Create new todo
export const createTodo = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        const todo = await Todo.create({
            title,
            description,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: 'Todo created successfully',
            data: todo
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error creating todo',
            error: error.message
        });
    }
};

// Update todo
export const updateTodo = async (req, res) => {
    try {
        const { title, description, completed, priority, dueDate } = req.body;

        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            { title, description, completed, priority, dueDate },
            { new: true, runValidators: true }
        );

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Todo updated successfully',
            data: todo
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating todo',
            error: error.message
        });
    }
};

// Delete todo
export const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Todo deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting todo',
            error: error.message
        });
    }
};

// Toggle todo completion status
export const toggleTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        todo.completed = !todo.completed;
        await todo.save();

        res.status(200).json({
            success: true,
            message: 'Todo status updated',
            data: todo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error toggling todo',
            error: error.message
        });
    }
};
