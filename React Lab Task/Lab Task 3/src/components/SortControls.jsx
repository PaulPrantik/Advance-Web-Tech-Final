import PropTypes from 'prop-types'

const options = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
]

function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by:</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          className={sortBy === opt.value ? 'sort-btn active' : 'sort-btn'}
          onClick={() => onSortChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

SortControls.propTypes = {
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
}

export default SortControls