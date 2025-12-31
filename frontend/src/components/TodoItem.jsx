import PropTypes from 'prop-types';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getPriorityEmoji = (priority) => {
        switch (priority) {
            case 'high': return '🔴';
            case 'medium': return '🟡';
            case 'low': return '🟢';
            default: return '⚪';
        }
    };

    return (
        <div className={`todo-item fade-in ${todo.completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo._id)}
            />

            <div className="todo-content">
                <h3 className="todo-title">{todo.title}</h3>
                {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                )}
                <div className="todo-meta">
                    <span className={`badge badge-priority-${todo.priority}`}>
                        {getPriorityEmoji(todo.priority)} {todo.priority}
                    </span>
                    {todo.dueDate && (
                        <span className="badge badge-date">
                            📅 {formatDate(todo.dueDate)}
                        </span>
                    )}
                </div>
            </div>

            <div className="todo-actions">
                <button
                    onClick={() => onEdit(todo)}
                    className="btn-icon btn-secondary"
                    title="Edit"
                >
                    ✏️
                </button>
                <button
                    onClick={() => onDelete(todo._id)}
                    className="btn-icon btn-danger"
                    title="Delete"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

TodoItem.propTypes = {
    todo: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        description: PropTypes.string,
        completed: PropTypes.bool.isRequired,
        priority: PropTypes.string.isRequired,
        dueDate: PropTypes.string
    }).isRequired,
    onToggle: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onEdit: PropTypes.func.isRequired
};

export default TodoItem;
