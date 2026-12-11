import { useStudents } from '../context/useStudents'

const options = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
]

function SortControls() {
  const { sortBy, setSortBy } = useStudents()

  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by:</span>
      
      {options.map((opt) => (
        <button
          key={opt.value}
      
          className={sortBy === opt.value ? 'sort-btn active' : 'sort-btn'}
          onClick={() => setSortBy(opt.value)}
        >
          {opt.label}
 </button>
      ))}
    </div>
  )
}

export default SortControls