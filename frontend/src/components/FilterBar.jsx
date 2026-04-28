import { useState, useEffect, useRef } from 'react';
import { useTasks } from '../context/TaskContext';

const FilterBar = ({ onClearCompleted }) => {
  const { filters, updateFilters } = useTasks();
  const [searchInput, setSearchInput] = useState(filters.search || '');
  const debounceRef = useRef(null);

  // Debounce search
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (searchInput !== filters.search) {
        updateFilters({ search: searchInput });
      }
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [searchInput]);

  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'priority', label: 'Priority' },
    { value: 'dueDate', label: 'Due Date' },
  ];

  const priorityOptions = [
    { value: '', label: 'All Priorities' },
    { value: 'High', label: '🔴 High' },
    { value: 'Medium', label: '🟡 Medium' },
    { value: 'Low', label: '🟢 Low' },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="input search-input"
            placeholder="Search tasks..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          {searchInput && (
            <button
              className="search-clear"
              onClick={() => { setSearchInput(''); updateFilters({ search: '' }); }}
            >×</button>
          )}
        </div>

        <select
          className="input select-input"
          value={filters.sort}
          onChange={(e) => updateFilters({ sort: e.target.value })}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          className="input select-input"
          value={filters.priority}
          onChange={(e) => updateFilters({ priority: e.target.value })}
        >
          {priorityOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-row filter-row--between">
        <div className="status-tabs">
          {statusOptions.map((o) => (
            <button
              key={o.value}
              className={`tab-btn ${filters.status === o.value ? 'tab-btn--active' : ''}`}
              onClick={() => updateFilters({ status: o.value })}
            >
              {o.label}
            </button>
          ))}
        </div>
        <button className="btn btn-danger btn-sm" onClick={onClearCompleted}>
          🗑 Clear Completed
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
