'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

interface Student {
  id: string
  name: string
}

interface Attendance {
  id: string
  studentId: string
  student: Student
  date: string
  status: string
  createdAt: string
}

const statusLabels: Record<string, string> = {
  presente: 'Presente',
  ausente: 'Ausente',
  tardanza: 'Tardanza',
}

const statusColors: Record<string, string> = {
  presente: 'bg-[#22c55e]/20 text-[#22c55e]',
  ausente: 'bg-[#ef4444]/20 text-[#ef4444]',
  tardanza: 'bg-[#f59e0b]/20 text-[#f59e0b]',
}

export default function AttendancePage() {
  const [attendances, setAttendances] = useState<Attendance[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0])
  const [formData, setFormData] = useState({
    studentId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'presente',
  })

  const fetchAttendances = async () => {
    try {
      const res = await fetch('/api/asistencia')
      const data = await res.json()
      setAttendances(data)
    } catch (error) {
      console.error('Error fetching attendances:', error)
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
    fetchAttendances()
    fetchStudents()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingId ? `/api/asistencia/${editingId}` : '/api/asistencia'
      const method = editingId ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        fetchAttendances()
        setShowForm(false)
        setEditingId(null)
        setFormData({ studentId: '', date: new Date().toISOString().split('T')[0], status: 'presente' })
      }
    } catch (error) {
      console.error('Error saving attendance:', error)
    }
  }

  const handleEdit = (attendance: Attendance) => {
    setFormData({
      studentId: attendance.studentId,
      date: attendance.date.split('T')[0],
      status: attendance.status,
    })
    setEditingId(attendance.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este registro?')) return
    try {
      await fetch(`/api/asistencia/${id}`, { method: 'DELETE' })
      fetchAttendances()
    } catch (error) {
      console.error('Error deleting attendance:', error)
    }
  }

  const filteredAttendances = attendances.filter(a => a.date.split('T')[0] === filterDate)

  const attendanceStats = {
    presente: filteredAttendances.filter(a => a.status === 'presente').length,
    ausente: filteredAttendances.filter(a => a.status === 'ausente').length,
    tardanza: filteredAttendances.filter(a => a.status === 'tardanza').length,
    total: filteredAttendances.length,
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[#fafafa]">Asistencia</h1>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ studentId: '', date: new Date().toISOString().split('T')[0], status: 'presente' }) }}>
          {showForm ? 'Cancelar' : 'Registrar Asistencia'}
        </Button>
      </div>

      {/* Date Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-[#a3a3a3] mb-2">Filtrar por fecha</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="px-4 py-2 bg-[#171717] border border-[#262626] rounded-lg text-[#fafafa]"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-4">
            <p className="text-2xl font-bold text-[#22c55e]">{attendanceStats.presente}</p>
            <p className="text-sm text-[#a3a3a3]">Presentes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-2xl font-bold text-[#ef4444]">{attendanceStats.ausente}</p>
            <p className="text-sm text-[#a3a3a3]">Ausentes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-2xl font-bold text-[#f59e0b]">{attendanceStats.tardanza}</p>
            <p className="text-sm text-[#a3a3a3]">Tardanzas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-2xl font-bold text-[#fafafa]">{attendanceStats.total}</p>
            <p className="text-sm text-[#a3a3a3]">Total</p>
          </CardContent>
        </Card>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Asistencia' : 'Nueva Asistencia'}</CardTitle>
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
                  <label className="block text-sm font-medium text-[#a3a3a3] mb-1">Fecha</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 bg-[#171717] border border-[#262626] rounded-lg text-[#fafafa]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#a3a3a3] mb-1">Estado</label>
                <div className="flex gap-4">
                  {['presente', 'ausente', 'tardanza'].map((s) => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value={s}
                        checked={formData.status === s}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-4 h-4 accent-[#14b8a6]"
                      />
                      <span className="text-[#fafafa]">{statusLabels[s]}</span>
                    </label>
                  ))}
                </div>
              </div>
              <Button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-[#a3a3a3]">Cargando...</p>
      ) : filteredAttendances.length === 0 ? (
        <p className="text-[#525252]">No hay registros de asistencia para esta fecha.</p>
      ) : (
        <Card>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#262626]">
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Estudiante</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Fecha</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Estado</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-[#a3a3a3]">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendances.map((attendance) => (
                  <tr key={attendance.id} className="border-b border-[#262626] last:border-0">
                    <td className="px-6 py-4 text-[#fafafa] font-medium">{attendance.student.name}</td>
                    <td className="px-6 py-4 text-[#a3a3a3]">
                      {new Date(attendance.date).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[attendance.status]}`}>
                        {statusLabels[attendance.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(attendance)}>
                          Editar
                        </Button>
                        <Button size="sm" variant="ghost" className="text-[#ef4444]" onClick={() => handleDelete(attendance.id)}>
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
