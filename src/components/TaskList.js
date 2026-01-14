import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleComplete, onDeleteTask, onEditTask }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📝</div>
                <p className="empty-state-text">
                    No tasks found. Add your first task to get started!
                </p>
            </div>
        );
    }

    return (
        <div className="task-list-container">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={onToggleComplete}
                    onDeleteTask={onDeleteTask}
                    onEditTask={onEditTask}
                />
            ))}
        </div>
    );
}

export default TaskList;
