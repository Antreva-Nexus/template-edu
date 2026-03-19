'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'

interface Student {
  id: string
  name: string
  parentName: string | null
  phone: string
  email: string | null
  notes: string | null
  createdAt: string
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    parentName: '',
    phone: '',
    email: '',
    notes: '',
  })

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/estudiantes')
      const data = await res.json()
      setStudents(data)
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingId ? `/api/estudiantes/${editingId}` : '/api/estudiantes'
      const method = editingId ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        fetchStudents()
        setShowForm(false)
        setEditingId(null)
        setFormData({ name: '', parentName: '', phone: '', email: '', notes: '' })
      }
    } catch (error) {
      console.error('Error saving student:', error)
    }
  }

  const handleEdit = (student: Student) => {
    setFormData({
      name: student.name,
      parentName: student.parentName || '',
      phone: student.phone,
      email: student.email || '',
      notes: student.notes || '',
    })
    setEditingId(student.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este estudiante?')) return
    try {
      await fetch(`/api/estudiantes/${id}`, { method: 'DELETE' })
      fetchStudents()
    } catch (error) {
      console.error('Error deleting student:', error)
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[#fafafa]">Estudiantes</h1>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ name: '', parentName: '', phone: '', email: '', notes: '' }) }}>
          {showForm ? 'Cancelar' : 'Agregar Estudiante'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Estudiante' : 'Nuevo Estudiante'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Nombre del estudiante"
                  placeholder="Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Nombre del padre/tutor"
                  placeholder="María Pérez"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Teléfono"
                  placeholder="809 123 4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
                <Input
                  label="Email"
                  placeholder="juan@email.com"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <Input
                label="Notas"
                placeholder="Notas adicionales..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
              <Button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-[#a3a3a3]">Cargando...</p>
      ) : students.length === 0 ? (
        <p className="text-[#525252]">No hay estudiantes registrados.</p>
      ) : (
        <Card>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#262626]">
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Nombre</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Teléfono</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Tutor</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Fecha</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-[#a3a3a3]">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b border-[#262626] last:border-0">
                    <td className="px-6 py-4">
                      <div className="text-[#fafafa] font-medium">{student.name}</div>
                      {student.email && <div className="text-sm text-[#525252]">{student.email}</div>}
                    </td>
                    <td className="px-6 py-4 text-[#a3a3a3]">{student.phone}</td>
                    <td className="px-6 py-4 text-[#a3a3a3]">{student.parentName || '-'}</td>
                    <td className="px-6 py-4 text-[#525252] text-sm">
                      {new Date(student.createdAt).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(student)}>
                          Editar
                        </Button>
                        <Button size="sm" variant="ghost" className="text-[#ef4444]" onClick={() => handleDelete(student.id)}>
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
