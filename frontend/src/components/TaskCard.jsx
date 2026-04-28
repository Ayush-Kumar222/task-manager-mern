import { format, isPast, parseISO } from 'date-fns';

const priorityColors = {
  High: 'priority--high',
  Medium: 'priority--medium',
  Low: 'priority--low',
};

const priorityDots = {
  High: '🔴',
  Medium: '🟡',
  Low: '🟢',
};

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const isOverdue =
    task.dueDate && !task.completed && isPast(new Date(task.dueDate));

  const formatDate = (dateStr) => {
    try {
      return format(new Date(dateStr), 'MMM d, yyyy');
    } catch {
      return dateStr;
    }
  };

  return (
    <div className={`task-card ${task.completed ? 'task-card--done' : ''} ${isOverdue ? 'task-card--overdue' : ''}`}>
      <div className="task-card-left">
        <button
          className={`checkbox ${task.completed ? 'checkbox--checked' : ''}`}
          onClick={() => onToggle(task._id)}
          aria-label="Toggle completion"
        >
          {task.completed && <span>✓</span>}
        </button>
      </div>

      <div className="task-card-body">
        <div className="task-header">
          <h3 className={`task-title ${task.completed ? 'task-title--done' : ''}`}>
            {task.title}
          </h3>
          <span className={`priority-badge ${priorityColors[task.priority]}`}>
            {priorityDots[task.priority]} {task.priority}
          </span>
        </div>

        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}

        <div className="task-meta">
          {task.dueDate && (
            <span className={`task-due ${isOverdue ? 'task-due--overdue' : ''}`}>
              {isOverdue ? '⚠️' : '📅'} {formatDate(task.dueDate)}
              {isOverdue && ' · Overdue'}
            </span>
          )}
          {task.completed && task.completedAt && (
            <span className="task-completed-at">
              ✅ Done {formatDate(task.completedAt)}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button
          className="icon-btn icon-btn--edit"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
        >✏️</button>
        <button
          className="icon-btn icon-btn--delete"
          onClick={() => onDelete(task._id)}
          aria-label="Delete task"
        >🗑</button>
      </div>
    </div>
  );
};

export default TaskCard;
