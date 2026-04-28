import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, loading, loadTasks, addTask, editTask, toggle, remove, clearCompleted } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const handleOpenCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleModalSubmit = async (data) => {
    if (editingTask) {
      await editTask(editingTask._id, data);
    } else {
      await addTask(data);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      await remove(id);
    }
  };

  const handleClearCompleted = async () => {
    if (window.confirm('Delete all completed tasks?')) {
      await clearCompleted();
    }
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-greeting">
            {greeting()}, <span className="highlight">{user?.name.split(' ')[0]}</span> 👋
          </h1>
          <p className="dashboard-subtext">Here's what's on your plate today</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenCreate}>
          + New Task
        </button>
      </div>

      <StatsBar />

      <FilterBar onClearCompleted={handleClearCompleted} />

      <div className="task-list">
        {loading ? (
          <div className="empty-state">
            <div className="spinner" />
            <p>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No tasks found</h3>
            <p>Try adjusting your filters or create a new task.</p>
            <button className="btn btn-primary" onClick={handleOpenCreate}>
              + Create Task
            </button>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggle={toggle}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        editTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;
