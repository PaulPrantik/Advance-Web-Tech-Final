import { useState } from 'react'
import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

function StudentCard({
  
  
  
      name,
  id,
  avatar,
  gpa,
  major,
  courses,
  onFavoriteChange,
}) {
  const [isFavorite, setIsFavorite] = useState(false)

       
  
  
  const handleToggle = () => {
    const next = !isFavorite
    setIsFavorite(next)
    onFavoriteChange(id, next)
  }

  return (
    <article className="student-card">
      <button
        className={isFavorite ? 'fav-btn active' : 'fav-btn'}
       
       
        onClick={handleToggle}
        aria-label="Toggle favorite"
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <img className="student-avatar" src={avatar} alt={name} />
      <h3 className="student-name">{name}</h3>
      <p className="student-meta">ID: {id}</p>
      <p className="student-meta">{major}</p>

      <StatBadge label="GPA" value={gpa} />

      <div className="student-courses">
       
        {courses.map((course) => (
          
          <CourseTag
            key={course.name}
            courseName={course.name}
            color={course.color}
          />
        ))}
      </div>
    </article>
  )
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
  onFavoriteChange: PropTypes.func.isRequired,
}

export default StudentCard