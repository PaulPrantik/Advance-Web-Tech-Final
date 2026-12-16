import { useState, useCallback } from 'react'
import { useStudents } from '../context/useStudents'
import Notification from './Notification'

const emptyForm = {
  name: '',
       id: '',
  major: '',
          gpa: '',
  courses: '',
}

const COURSE_COLORS = [
  '#4b6b5f',
  '#8a6d3b',
    
  
  '#6b5b7b',
  '#7a4a4a',
  
  
  '#3f6078',
]

function AddStudentForm() {
  const { students, addStudent } = useStudents()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const dismissNotice = useCallback(() => setNotice(''), [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const newErrors = {}

    if (form.name.trim() === '') {
      newErrors.name = 'Name is required.'
    }

    const idText = form.id.trim()
    if (idText === '') {
      newErrors.id = 'Student ID is required.'
    } else if (!/^\d+$/.test(idText)) {
      newErrors.id = 'Student ID must contain digits only.'
    } else if (students.some((s) => String(s.id) === idText)) {
      newErrors.id = 'This Student ID already exists.'
    }

    if (form.major.trim() === '') {
      newErrors.major = 'Major is required.'
    }

    const gpaText = form.gpa.trim()
    const gpaNumber = Number(gpaText)
    if (gpaText === '') {
      newErrors.gpa = 'GPA is required.'
    } else if (Number.isNaN(gpaNumber) || gpaNumber < 0 || gpaNumber > 4) {
      newErrors.gpa = 'GPA must be a number between 0 and 4.0.'
    }

    const courseList = form.courses
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c !== '')
    if (courseList.length === 0) {
      newErrors.courses = 'Enter at least one course (comma separated).'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    const courses = form.courses
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c !== '')
      .map((courseName, index) => ({
        name: courseName,
        color: COURSE_COLORS[index % COURSE_COLORS.length],
      }))

    const name = form.name.trim()

    addStudent({
      id: Number(form.id.trim()),
      name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        name
      )}&size=150&background=dcdcd5&color=1a1a1a`,
      gpa: Number(form.gpa.trim()),
      major: form.major.trim(),
      courses,
    })

    setForm(emptyForm)
    setErrors({})
    setNotice(`${name} was added successfully.`)
  }

  return (
    <>
      {notice && <Notification message={notice} onDismiss={dismissNotice} />}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <h2 className="form-title">Add Student</h2>

        <label className="form-field">
          <span>Full Name</span>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <small className="form-error">{errors.name}</small>}
        
        
        
        </label>

        <label className="form-field">
          <span>Student ID</span>
          <input name="id" value={form.id} onChange={handleChange} />
          {errors.id && <small className="form-error">{errors.id}</small>}
        </label>




        <label className="form-field">
          <span>Major</span>
          <input name="major" value={form.major} onChange={handleChange} />
          {errors.major && (
            <small className="form-error">{errors.major}</small>
          )}
        </label>

        <label className="form-field">
          <span>GPA</span>
          <input name="gpa" value={form.gpa} onChange={handleChange} />
          {errors.gpa && <small className="form-error">{errors.gpa}</small>}
        </label>

        <label className="form-field">
          
          
          
          <span>Courses (comma separated)</span>
          <input
            name="courses"
            value={form.courses}
            onChange={handleChange}
            placeholder="React, Databases"
          />
          {errors.courses && (
            <small className="form-error">{errors.courses}</small>
          )}
        </label>

        <button className="form-submit" type="submit">
          Add Student
        </button>
      </form>
    </>
  )
}

export default AddStudentForm