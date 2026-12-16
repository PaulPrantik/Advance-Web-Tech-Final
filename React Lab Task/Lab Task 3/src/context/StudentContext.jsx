import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'


import { StudentContext } from './studentContextObject'

import { initialStudents } from '../studentsData'




const STORAGE_KEY = 'student-dashboard:students'

function loadSavedStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [favoriteIds, setFavoriteIds] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = loadSavedStudents()
      setStudents(saved ?? initialStudents)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) return
    try {


      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
    } catch {
                              // storage full or blocked: ignore
    }




  }, [students, loading])

  const toggleFavorite = (id) => {

    setFavoriteIds((prev) =>



      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    )
  }

  const addStudent = (student) => {
    setStudents((prev) => [...prev, student])
  }

  const removeStudent = (id) => {
    
    setStudents((prev) => prev.filter((s) => s.id !== id))

    setFavoriteIds((prev) => prev.filter((favId) => favId !== id))
  }

  const value = {
    students,
    loading,
    query,
    setQuery,
    sortBy,
    setSortBy,
    favoriteIds,
    toggleFavorite,
    addStudent,
    removeStudent,
  }

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  )
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
}