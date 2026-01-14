import React, { useState, useEffect } from 'react';
import './App.css';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('date');
    const [editingTask, setEditingTask] = useState(null);

    // Load tasks from localStorage on mount
    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            try {
                setTasks(JSON.parse(savedTasks));
            } catch (error) {
                console.error('Error loading tasks:', error);
            }
        }
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // Add new task
    const handleAddTask = (taskData) => {
        const newTask = {
            id: Date.now().toString(),
            ...taskData,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTasks([newTask, ...tasks]);
    };

    // Update existing task
    const handleUpdateTask = (taskId, taskData) => {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? { ...task, ...taskData }
                : task
        ));
        setEditingTask(null);
    };

    // Toggle task completion
    const handleToggleComplete = (taskId) => {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? { ...task, completed: !task.completed }
                : task
        ));
    };

    // Delete task
    const handleDeleteTask = (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            setTasks(tasks.filter(task => task.id !== taskId));
            if (editingTask && editingTask.id === taskId) {
                setEditingTask(null);
            }
        }
    };

    // Start editing task
    const handleEditTask = (task) => {
        setEditingTask(task);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Cancel editing
    const handleCancelEdit = () => {
        setEditingTask(null);
    };

    // Filter tasks
    const getFilteredTasks = () => {
        let filtered = [...tasks];

        // Apply filter
        switch (filter) {
            case 'active':
                filtered = filtered.filter(task => !task.completed);
                break;
            case 'completed':
                filtered = filtered.filter(task => task.completed);
                break;
            case 'work':
            case 'personal':
            case 'shopping':
            case 'health':
            case 'other':
                filtered = filtered.filter(task => task.category === filter);
                break;
            default:
                break;
        }

        // Apply sorting
        switch (sortBy) {
            case 'date':
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                filtered.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
                break;
            case 'dueDate':
                filtered.sort((a, b) => {
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                });
                break;
            case 'title':
                filtered.sort((a, b) => a.title.localeCompare(b.title));
                break;
            default:
                break;
        }

        return filtered;
    };

    // Calculate statistics
    const stats = {
        total: tasks.length,
        active: tasks.filter(t => !t.completed).length,
        completed: tasks.filter(t => t.completed).length,
        highPriority: tasks.filter(t => t.priority === 'high' && !t.completed).length,
    };

    const filteredTasks = getFilteredTasks();

    return (
        <div className="App">
            <div className="app-container">
                {/* Header */}
                <header className="app-header">
                    <h1 className="app-title">Task Manager</h1>
                    <p className="app-subtitle">Organize your life, one task at a time</p>
                </header>

                {/* Statistics */}
                <div className="stats-container">
                    <div className="stat-card">
                        <div className="stat-number">{stats.total}</div>
                        <div className="stat-label">Total Tasks</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.active}</div>
                        <div className="stat-label">Active</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.completed}</div>
                        <div className="stat-label">Completed</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">{stats.highPriority}</div>
                        <div className="stat-label">High Priority</div>
                    </div>
                </div>

                {/* Task Input */}
                <TaskInput
                    onAddTask={handleAddTask}
                    editingTask={editingTask}
                    onUpdateTask={handleUpdateTask}
                    onCancelEdit={handleCancelEdit}
                />

                {/* Filters and Controls */}
                <div className="controls-section">
                    <div className="filter-container">
                        <span className="filter-label">Filter:</span>
                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                All
                            </button>
                            <button
                                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                                onClick={() => setFilter('active')}
                            >
                                Active
                            </button>
                            <button
                                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                                onClick={() => setFilter('completed')}
                            >
                                Completed
                            </button>
                            <button
                                className={`filter-btn ${filter === 'work' ? 'active' : ''}`}
                                onClick={() => setFilter('work')}
                            >
                                Work
                            </button>
                            <button
                                className={`filter-btn ${filter === 'personal' ? 'active' : ''}`}
                                onClick={() => setFilter('personal')}
                            >
                                Personal
                            </button>
                            <button
                                className={`filter-btn ${filter === 'shopping' ? 'active' : ''}`}
                                onClick={() => setFilter('shopping')}
                            >
                                Shopping
                            </button>
                            <button
                                className={`filter-btn ${filter === 'health' ? 'active' : ''}`}
                                onClick={() => setFilter('health')}
                            >
                                Health
                            </button>
                            <button
                                className={`filter-btn ${filter === 'other' ? 'active' : ''}`}
                                onClick={() => setFilter('other')}
                            >
                                Other
                            </button>
                        </div>
                    </div>

                    <div className="sort-container">
                        <span className="filter-label">Sort by:</span>
                        <select
                            className="sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="date">Date Created</option>
                            <option value="priority">Priority</option>
                            <option value="dueDate">Due Date</option>
                            <option value="title">Title (A-Z)</option>
                        </select>
                    </div>
                </div>

                {/* Task List */}
                <TaskList
                    tasks={filteredTasks}
                    onToggleComplete={handleToggleComplete}
                    onDeleteTask={handleDeleteTask}
                    onEditTask={handleEditTask}
                />
            </div>
        </div>
    );
}

export default App;
