import DashboardHeader from './components/DashboardHeader'

function App() {
  return (
  <div>
      <DashboardHeader


        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        
        
        navItems={['Home', 'Students', 'Courses', 'Reports']}
      />
    </div>
  )
}

export default App