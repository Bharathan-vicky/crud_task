import PropTypes from 'prop-types';

const Filters = ({ filters, onFilterChange }) => {
    return (
        <div className="filters">
            <div className="filter-group">
                <label htmlFor="statusFilter">Status</label>
                <select
                    id="statusFilter"
                    value={filters.completed || ''}
                    onChange={(e) => onFilterChange('completed', e.target.value)}
                >
                    <option value="">All Todos</option>
                    <option value="false">Active</option>
                    <option value="true">Completed</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="priorityFilter">Priority</label>
                <select
                    id="priorityFilter"
                    value={filters.priority || ''}
                    onChange={(e) => onFilterChange('priority', e.target.value)}
                >
                    <option value="">All Priorities</option>
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="limitFilter">Items per page</label>
                <select
                    id="limitFilter"
                    value={filters.limit || 10}
                    onChange={(e) => onFilterChange('limit', e.target.value)}
                >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                </select>
            </div>
        </div>
    );
};

Filters.propTypes = {
    filters: PropTypes.object.isRequired,
    onFilterChange: PropTypes.func.isRequired
};

export default Filters;
