import { useEffect } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'

import Spinner from './components/Spinner'

import SearchBar from './components/SearchBar'

import SortControls from './components/SortControls'

import AddStudentForm from './components/AddStudentForm'
import { useStudents } from './context/useStudents'

function App() {
  
  
  
  const { students, loading, query, sortBy, favoriteIds } = useStudents()

  const q = query.trim().toLowerCase()
  const filteredStudents = students.filter(
    (s) => s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)
  )

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    
      if (sortBy === 'gpa') return b.gpa - a.gpa
    return 0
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
        favoriteCount={favoriteIds.length}
      />

      
      <main className="main">
        {loading ? (
          <Spinner />
        ) : (
          <>
            <AddStudentForm />
            <SearchBar />
            <SortControls />

            <section className="summary">
              <StatBadge label="Total Students" value={totalStudents} />
              <StatBadge label="Average GPA" value={averageGpa} />
            </section>

           
   {filteredStudents.length === 0 ? (
              <p className="empty-message">No students match your search.</p>
            ) : (
              <section className="student-grid">
                {sortedStudents.map((student) => (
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