import { useState, useEffect } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import Spinner from './components/Spinner'
import SearchBar from './components/SearchBar'
import { initialStudents } from './studentsData'

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const filteredStudents = students.filter((s) => {
    const q = query.trim().toLowerCase()
    return (
      s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)
    )
  })

  
  
  
  useEffect(() => {
    document.title = `Dashboard — ${filteredStudents.length} Students`
  }, [filteredStudents.length])

  const totalStudents = filteredStudents.length
  const averageGpa =
    totalStudents === 0
      ? '0.00'
      : (
          filteredStudents.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
        ).toFixed(2)

  return (
    <div>
      <DashboardHeader
       
       
       
       title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        navItems={['Home', 'Students', 'Courses', 'Reports']}
      />

      <main className="main">
        {loading ? (
          <Spinner />
        ) : (
          <>
            <SearchBar query={query} onQueryChange={setQuery} />

            <section className="summary">
              <StatBadge label="Total Students" value={totalStudents} />
              <StatBadge label="Average GPA" value={averageGpa} />
            </section>

            {filteredStudents.length === 0 ? (
              <p className="empty-message">No students match your search.</p>
            ) : (
<section className="student-grid">
                
                
                
                {filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    name={student.name}
                    id={student.id}
                  
                    avatar={student.avatar}
                    gpa={student.gpa}
                    major={student.major}
                    courses={student.courses}
                  />
                ))}
              </section>
            )}
   </>
        )}
      </main>
    </div>
  )
}

export default App