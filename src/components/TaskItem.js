import React from 'react';

function TaskItem({ task, onToggleComplete, onDeleteTask, onEditTask }) {
    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    };

    const isOverdue = (dateString) => {
        if (!dateString) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dueDate = new Date(dateString);
        return dueDate < today && !task.completed;
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-header">
                <div
                    className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                    onClick={() => onToggleComplete(task.id)}
                    role="checkbox"
                    aria-checked={task.completed}
                    tabIndex={0}
                />
                <div className="task-content">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && (
                        <p className="task-description">{task.description}</p>
                    )}

                    <div className="task-meta">
                        <span className={`task-category category-${task.category}`}>
                            {task.category}
                        </span>

                        <span className={`task-priority priority-${task.priority}`}>
                            {task.priority === 'high' && '🔴'}
                            {task.priority === 'medium' && '🟡'}
                            {task.priority === 'low' && '🟢'}
                            {task.priority}
                        </span>

                        {task.dueDate && (
                            <span
                                className="task-date"
                                style={{
                                    color: isOverdue(task.dueDate) ? '#f5576c' : 'inherit',
                                    fontWeight: isOverdue(task.dueDate) ? '600' : 'normal'
                                }}
                            >
                                📅 {formatDate(task.dueDate)}
                                {isOverdue(task.dueDate) && ' (Overdue)'}
                            </span>
                        )}

                        <span className="task-date">
                            Created: {formatDate(task.createdAt)}
                        </span>
                    </div>

                    <div className="task-actions">
                        <button
                            className="btn-icon btn-edit"
                            onClick={() => onEditTask(task)}
                            aria-label="Edit task"
                        >
                            ✏️ Edit
                        </button>
                        <button
                            className="btn-icon btn-delete"
                            onClick={() => onDeleteTask(task.id)}
                            aria-label="Delete task"
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TaskItem;
