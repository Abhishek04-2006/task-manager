import React, { useState, useEffect } from 'react';

function TaskInput({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('personal');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');

    // Populate form when editing
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description || '');
            setCategory(editingTask.category);
            setPriority(editingTask.priority);
            setDueDate(editingTask.dueDate || '');
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert('Please enter a task title');
            return;
        }

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            category,
            priority,
            dueDate,
        };

        if (editingTask) {
            onUpdateTask(editingTask.id, taskData);
        } else {
            onAddTask(taskData);
        }

        // Reset form
        resetForm();
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setCategory('personal');
        setPriority('medium');
        setDueDate('');
    };

    const handleCancel = () => {
        resetForm();
        onCancelEdit();
    };

    return (
        <div className="task-input-container">
            <form onSubmit={handleSubmit} className="task-input-form">
                <div className="input-group">
                    <label htmlFor="task-title" className="input-label">
                        Task Title *
                    </label>
                    <input
                        id="task-title"
                        type="text"
                        className="task-input"
                        placeholder="Enter your task..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="task-description" className="input-label">
                        Description
                    </label>
                    <textarea
                        id="task-description"
                        className="task-textarea"
                        placeholder="Add more details about your task..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="input-row">
                    <div className="input-group">
                        <label htmlFor="task-category" className="input-label">
                            Category
                        </label>
                        <select
                            id="task-category"
                            className="task-select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="work">Work</option>
                            <option value="personal">Personal</option>
                            <option value="shopping">Shopping</option>
                            <option value="health">Health</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label htmlFor="task-priority" className="input-label">
                            Priority
                        </label>
                        <select
                            id="task-priority"
                            className="task-select"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>

                <div className="input-group">
                    <label htmlFor="task-due-date" className="input-label">
                        Due Date
                    </label>
                    <input
                        id="task-due-date"
                        type="date"
                        className="task-input"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                        {editingTask ? '✓ Update Task' : '+ Add Task'}
                    </button>
                    {editingTask && (
                        <button
                            type="button"
                            className="btn-icon"
                            onClick={handleCancel}
                            style={{ padding: '1rem 2rem' }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default TaskInput;
