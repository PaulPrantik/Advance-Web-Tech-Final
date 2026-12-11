import { useContext } from 'react'


import { StudentContext } from './studentContextObject'

export function useStudents() {
  
  
    const context = useContext(StudentContext)
 
 
    if (context === null) {
    throw new Error('useStudents must be used inside StudentProvider')
  }
  return context
}