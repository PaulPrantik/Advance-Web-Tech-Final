import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import StatBadge from './components/StatBadge'

const students = [
  {
    id: 23510161,
    name: 'Prantik Paul',
    avatar: '/avatars/prantikk.jpg',
    gpa: 3.8,
    major: 'Computer Science',
    courses: [
      { name: 'React', color: '#0d9488' },
      { name: 'Databases', color: '#d97706' },
    ],
  },
  {
    id: 1002,
    name: 'Mehzabin Tasnim Orpa',
    avatar: 'https://i.pravatar.cc/150?img=47',
    gpa: 3.6,
    major: 'Software Engineering',
    courses: [
      { name: 'Algorithms', color: '#e11d48' },
      { name: 'Web Tech', color: '#0d9488' },
    ],
  },
  {
    id: 1003,
    name: 'Sadman Sakib Arnob',
    avatar: 'https://i.pravatar.cc/150?img=12',
    gpa: 3.2,
    major: 'Information Technology',
    courses: [
      { name: 'Networking', color: '#7c3aed' },
      { name: 'Security', color: '#d97706' },
    ],
  },
  {
    id: 1004,
    name: 'Nusrat Jahan',
    avatar: 'https://i.pravatar.cc/150?img=32',
    gpa: 3.9,
    major: 'Data Science',
    courses: [
      { name: 'Statistics', color: '#059669' },
      { name: 'Machine Learning', color: '#e11d48' },
    ],
  },
]

function App() {
  const totalStudents = students.length
  const averageGpa = (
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
      </main>
    </div>
  )
}

export default App