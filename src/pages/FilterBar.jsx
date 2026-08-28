export default function FilterBar({ 
  searchQuery, 
  onSearchChange, 
  filterStatus, 
  onFilterChange, 
  onRefresh, 
  isLoading 
}) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />

      <div className="filter-controls">
        <select
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Tasks</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>

        <button 
          onClick={onRefresh} 
          disabled={isLoading} 
          className="btn btn-secondary"
        >
          {isLoading ? 'Refreshing...' : '↻ Refresh'}
        </button>
      </div>
    </div>
  );
}