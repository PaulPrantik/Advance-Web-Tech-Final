import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { StudentContext } from './studentContextObject'
import { initialStudents } from '../studentsData'

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [favoriteIds, setFavoriteIds] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    )
  }

  const addStudent = (student) => {
    setStudents((prev) => [...prev, student])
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
  }

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  )
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
}