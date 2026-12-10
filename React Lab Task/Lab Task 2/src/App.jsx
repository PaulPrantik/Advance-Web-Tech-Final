import { useState, useEffect } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'
import Spinner from './components/Spinner'
import { initialStudents } from './studentsData'


function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

 
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const totalStudents = students.length
  const averageGpa =
    totalStudents === 0
      ? '0.00'
      : (
          students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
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
            <section className="summary">
              <StatBadge label="Total Students" value={totalStudents} />
              <StatBadge label="Average GPA" value={averageGpa} />
            </section>

            <section className="student-grid">
              {students.map((student) => (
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
          </>
        )}

        
      </main>
    </div>
  )
}

export default App