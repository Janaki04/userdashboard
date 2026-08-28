import { useState, useEffect, useMemo } from 'react';
import { todoService } from '../components/todoService';
import TodoForm from './TodoForm';
import FilterBar from './FilterBar';
import TodoList from './TodoList';
import LoadingSpinner from './LoadingSpinner';

export default function MainLayout() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const loadTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoService.fetchTodos(10);
      setTodos(data);
    } catch (err) {
      setError('Failed to fetch tasks. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAddTodo = async (title) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const created = await todoService.createTodo(title);
      const newTodo = { ...created, id: Date.now() };
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err) {
      setError('Failed to create task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleTodo = async (id, completed) => {
    setError(null);
    try {
      await todoService.updateTodo(id, { completed });
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed } : t))
      );
    } catch (err) {
      setError('Failed to update status.');
    }
  };

  const handleEditTodo = async (id, title) => {
    setError(null);
    try {
      await todoService.updateTodo(id, { title });
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, title } : t))
      );
    } catch (err) {
      setError('Failed to update task title.');
    }
  };

  const handleDeleteTodo = async (id) => {
    setError(null);
    try {
      await todoService.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesStatus =
        filterStatus === 'all'
          ? true
          : filterStatus === 'completed'
          ? todo.completed
          : !todo.completed;

      return matchesSearch && matchesStatus;
    });
  }, [todos, searchQuery, filterStatus]);

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  return (
    <div className="min-h-screen bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 text-slate-100 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-800/80 rounded-3xl shadow-2xl p-6 sm:p-8">
        
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-6 border-b border-slate-800 gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              Task Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Organize and track your daily targets
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-700/50 text-xs text-slate-300 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{completedCount}/{todos.length} Done</span>
          </div>
        </header>

        {error && (
          <div className="mb-5 flex items-center justify-between gap-3 px-4 py-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-xl text-sm animate-fade-in">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-rose-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-rose-400 hover:text-rose-200 text-lg leading-none font-bold"
            >
              &times;
            </button>
          </div>
        )}

        <div className="space-y-5">
          <TodoForm onAddTodo={handleAddTodo} isSubmitting={isSubmitting} />

          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
            onRefresh={loadTodos}
            isLoading={loading}
          />

          {loading ? (
            <LoadingSpinner />
          ) : (
            <TodoList
              todos={filteredTodos}
              onToggle={handleToggleTodo}
              onEdit={handleEditTodo}
              onDelete={handleDeleteTodo}
            />
          )}
        </div>
      </div>
    </div>
  );
}