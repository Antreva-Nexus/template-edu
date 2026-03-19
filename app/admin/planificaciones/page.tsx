'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'

interface LessonPlan {
  id: string
  subject: string
  topic: string
  notes: string | null
  date: string
  createdAt: string
}

const subjects = ['Matemáticas', 'Español', 'Inglés', 'Ciencias', 'Historia', 'Geografía', 'Arte', 'Música', 'Educación Física', 'Computación']

export default function LessonPlansPage() {
  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [filterDate, setFilterDate] = useState('')
  const [formData, setFormData] = useState({
    subject: '',
    topic: '',
    notes: '',
    date: new Date().toISOString().split('T')[0],
  })

  const fetchLessonPlans = async () => {
    try {
      const res = await fetch('/api/planificaciones')
      const data = await res.json()
      setLessonPlans(data)
    } catch (error) {
      console.error('Error fetching lesson plans:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLessonPlans()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingId ? `/api/planificaciones/${editingId}` : '/api/planificaciones'
      const method = editingId ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        fetchLessonPlans()
        setShowForm(false)
        setEditingId(null)
        setFormData({ subject: '', topic: '', notes: '', date: new Date().toISOString().split('T')[0] })
      }
    } catch (error) {
      console.error('Error saving lesson plan:', error)
    }
  }

  const handleEdit = (plan: LessonPlan) => {
    setFormData({
      subject: plan.subject,
      topic: plan.topic,
      notes: plan.notes || '',
      date: plan.date.split('T')[0],
    })
    setEditingId(plan.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta planificación?')) return
    try {
      await fetch(`/api/planificaciones/${id}`, { method: 'DELETE' })
      fetchLessonPlans()
    } catch (error) {
      console.error('Error deleting lesson plan:', error)
    }
  }

  const filteredPlans = filterDate 
    ? lessonPlans.filter(p => p.date.split('T')[0] === filterDate)
    : lessonPlans

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[#fafafa]">Planificaciones</h1>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ subject: '', topic: '', notes: '', date: new Date().toISOString().split('T')[0] }) }}>
          {showForm ? 'Cancelar' : 'Nueva Planificación'}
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
        {filterDate && (
          <Button 
            size="sm" 
            variant="ghost" 
            onClick={() => setFilterDate('')}
            className="ml-2"
          >
            Limpiar filtro
          </Button>
        )}
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Planificación' : 'Nueva Planificación'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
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
              <Input
                label="Tema"
                placeholder="Tema de la clase..."
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                required
              />
              <div>
                <label className="block text-sm font-medium text-[#a3a3a3] mb-1">Notas</label>
                <textarea
                  placeholder="Notas adicionales, objetivos, materiales..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 bg-[#171717] border border-[#262626] rounded-lg text-[#fafafa] min-h-[100px]"
                />
              </div>
              <Button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-[#a3a3a3]">Cargando...</p>
      ) : filteredPlans.length === 0 ? (
        <p className="text-[#525252]">No hay planificaciones registradas.</p>
      ) : (
        <div className="space-y-4">
          {filteredPlans.map((plan) => (
            <Card key={plan.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2 py-1 bg-[#14b8a6]/20 text-[#14b8a6] rounded text-sm font-medium">
                        {plan.subject}
                      </span>
                      <span className="text-[#525252] text-sm">
                        {new Date(plan.date).toLocaleDateString('es-DO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#fafafa] mb-2">{plan.topic}</h3>
                    {plan.notes && (
                      <p className="text-[#a3a3a3] text-sm">{plan.notes}</p>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="ghost" onClick={() => handleEdit(plan)}>
                      Editar
                    </Button>
                    <Button size="sm" variant="ghost" className="text-[#ef4444]" onClick={() => handleDelete(plan.id)}>
                      Eliminar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
