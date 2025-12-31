import { useState, useEffect } from 'react';
import { todoAPI } from './services/api';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import Pagination from './components/Pagination';
import Filters from './components/Filters';
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filters, setFilters] = useState({
    completed: '',
    priority: '',
    limit: 10
  });
  const [stats, setStats] = useState({ total: 0, completed: 0, active: 0 });

  // Fetch todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const filterParams = {};
      if (filters.completed !== '') filterParams.completed = filters.completed;
      if (filters.priority) filterParams.priority = filters.priority;

      const response = await todoAPI.getTodos(currentPage, filters.limit, filterParams);
      setTodos(response.data);
      setPagination(response.pagination);

      // Calculate stats
      const allTodos = await todoAPI.getTodos(1, 1000);
      const total = allTodos.pagination.totalItems;
      const completed = allTodos.data.filter(t => t.completed).length;
      setStats({ total, completed, active: total - completed });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch todos');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [currentPage, filters]);

  // Create todo
  const handleCreateTodo = async (todoData) => {
    try {
      await todoAPI.createTodo(todoData);
      fetchTodos();
      setCurrentPage(1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create todo');
    }
  };

  // Update todo
  const handleUpdateTodo = async (todoData) => {
    try {
      await todoAPI.updateTodo(editingTodo._id, todoData);
      setEditingTodo(null);
      fetchTodos();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update todo');
    }
  };

  // Toggle todo
  const handleToggleTodo = async (id) => {
    try {
      await todoAPI.toggleTodo(id);
      fetchTodos();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to toggle todo');
    }
  };

  // Delete todo
  const handleDeleteTodo = async (id) => {
    if (!confirm('Are you sure you want to delete this todo?')) return;

    try {
      await todoAPI.deleteTodo(id);
      fetchTodos();
      if (todos.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete todo');
    }
  };

  // Filter change handler
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>✨ Todo Manager</h1>
        <p>Organize your tasks with style — MERN Stack with Pagination</p>
      </header>

      {/* Stats */}
      <div className="stats">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Todos</div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)' }}>
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)' }}>
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">Active</div>
        </div>
      </div>

      {/* Form */}
      <TodoForm
        onSubmit={editingTodo ? handleUpdateTodo : handleCreateTodo}
        initialData={editingTodo}
        onCancel={editingTodo ? () => setEditingTodo(null) : null}
      />

      {/* Filters */}
      <Filters filters={filters} onFilterChange={handleFilterChange} />

      {/* Error */}
      {error && (
        <div className="card" style={{
          background: 'rgba(239, 68, 68, 0.1)',
          borderColor: 'var(--danger)',
          marginBottom: '2rem'
        }}>
          <p style={{ color: 'var(--danger)', textAlign: 'center' }}>❌ {error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      )}

      {/* Todo List */}
      {!loading && todos.length > 0 && (
        <div className="todo-list">
          {todos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              onEdit={setEditingTodo}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && todos.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>No todos found</h3>
          <p>Create your first todo to get started!</p>
        </div>
      )}

      {/* Pagination */}
      {!loading && pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          itemsPerPage={pagination.itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default App;
