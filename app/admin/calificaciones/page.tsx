'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'

interface Student {
  id: string
  name: string
}

interface Grade {
  id: string
  studentId: string
  student: Student
  subject: string
  grade: number
  term: string
  createdAt: string
}

const subjects = ['Matemáticas', 'Español', 'Inglés', 'Ciencias', 'Historia', 'Geografía', 'Arte', 'Música', 'Educación Física', 'Computación']
const terms = ['Primer Parcial', 'Segundo Parcial', 'Tercer Parcial', 'Cuarto Parcial', 'Examen Final']

export default function GradesPage() {
  const [grades, setGrades] = useState<Grade[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    studentId: '',
    subject: '',
    grade: '',
    term: '',
  })

  const fetchGrades = async () => {
    try {
      const res = await fetch('/api/calificaciones')
      const data = await res.json()
      setGrades(data)
    } catch (error) {
      console.error('Error fetching grades:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/estudiantes')
      const data = await res.json()
      setStudents(data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  useEffect(() => {
    fetchGrades()
    fetchStudents()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingId ? `/api/calificaciones/${editingId}` : '/api/calificaciones'
      const method = editingId ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        fetchGrades()
        setShowForm(false)
        setEditingId(null)
        setFormData({ studentId: '', subject: '', grade: '', term: '' })
      }
    } catch (error) {
      console.error('Error saving grade:', error)
    }
  }

  const handleEdit = (grade: Grade) => {
    setFormData({
      studentId: grade.studentId,
      subject: grade.subject,
      grade: grade.grade.toString(),
      term: grade.term,
    })
    setEditingId(grade.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta calificación?')) return
    try {
      await fetch(`/api/calificaciones/${id}`, { method: 'DELETE' })
      fetchGrades()
    } catch (error) {
      console.error('Error deleting grade:', error)
    }
  }

  const getStudentAverage = (studentId: string) => {
    const studentGrades = grades.filter(g => g.studentId === studentId)
    if (studentGrades.length === 0) return '-'
    const sum = studentGrades.reduce((acc, g) => acc + g.grade, 0)
    return (sum / studentGrades.length).toFixed(1)
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[#fafafa]">Calificaciones</h1>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ studentId: '', subject: '', grade: '', term: '' }) }}>
          {showForm ? 'Cancelar' : 'Agregar Calificación'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Calificación' : 'Nueva Calificación'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#a3a3a3] mb-1">Estudiante</label>
                  <select
                    className="w-full px-3 py-2 bg-[#171717] border border-[#262626] rounded-lg text-[#fafafa]"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar estudiante...</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#a3a3a3] mb-1">Materia</label>
                  <select
                    className="w-full px-3 py-2 bg-[#171717] border border-[#262626] rounded-lg text-[#fafafa]"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar materia...</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Calificación (0-100)"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  placeholder="85"
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-[#a3a3a3] mb-1">Período</label>
                  <select
                    className="w-full px-3 py-2 bg-[#171717] border border-[#262626] rounded-lg text-[#fafafa]"
                    value={formData.term}
                    onChange={(e) => setFormData({ ...formData, term: e.target.value })}
                    required
                  >
                    <option value="">Seleccionar período...</option>
                    {terms.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <Button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-[#a3a3a3]">Cargando...</p>
      ) : grades.length === 0 ? (
        <p className="text-[#525252]">No hay calificaciones registradas.</p>
      ) : (
        <Card>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#262626]">
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Estudiante</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Materia</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Período</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Nota</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Promedio</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-[#a3a3a3]">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((grade) => (
                  <tr key={grade.id} className="border-b border-[#262626] last:border-0">
                    <td className="px-6 py-4 text-[#fafafa] font-medium">{grade.student.name}</td>
                    <td className="px-6 py-4 text-[#a3a3a3]">{grade.subject}</td>
                    <td className="px-6 py-4 text-[#a3a3a3]">{grade.term}</td>
                    <td className="px-6 py-4">
                      <Badge variant={grade.grade >= 70 ? 'success' : 'error'}>
                        {grade.grade}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-[#14b8a6] font-medium">
                      {getStudentAverage(grade.studentId)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(grade)}>
                          Editar
                        </Button>
                        <Button size="sm" variant="ghost" className="text-[#ef4444]" onClick={() => handleDelete(grade.id)}>
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
