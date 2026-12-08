import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'

function App() {
  
  return (
    
    <div>
      <DashboardHeader
        title="Student Dashboard"
        
        tagline="Track students, courses and performance in one place"
        navItems={['Home', 'Students', 'Courses', 'Reports']}
      />
      
    <main style={{ padding: '2rem', maxWidth: '300px' }}>
        <StudentCard
          name="Prantik Paul"
          id={23510161}
         
          avatar="/avatars/prantikk.jpg"
          gpa={3.8}
          major="Computer Science"
         
          courses={[
            { name: 'React', color: '#0d9488' },
            { name: 'Databases', color: '#d97706' },
          ]}
        />
      </main>
    </div>
  )
}

export default App