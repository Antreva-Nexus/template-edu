'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'

interface Lead {
  id: string
  name: string
  phone: string
  email: string | null
  interest: string | null
  status: string
  notes: string | null
  createdAt: string
}

const statusOptions = [
  { value: 'nuevo', label: 'Nuevo' },
  { value: 'contactado', label: 'Contactado' },
  { value: 'interesado', label: 'Interesado' },
  { value: 'cerrado', label: 'Cerrado' },
]

const interestOptions = [
  { value: '', label: 'Selecciona servicio' },
  { value: 'clases_particulares', label: 'Clases Particulares' },
  { value: 'idiomas', label: 'Idiomas' },
  { value: 'preparacion_examenes', label: 'Preparación de Exámenes' },
  { value: 'otro', label: 'Otro' },
]

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: '',
    status: 'nuevo',
    notes: '',
  })

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/leads')
      setLeads(await res.json())
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        fetchLeads()
        setShowForm(false)
        setFormData({ name: '', phone: '', email: '', interest: '', status: 'nuevo', notes: '' })
      }
    } catch (error) {
      console.error('Error creating lead:', error)
    }
  }

  const handleStatusChange = async (lead: Lead, newStatus: string) => {
    try {
      await fetch(`/api/leads/${lead.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      fetchLeads()
    } catch (error) {
      console.error('Error updating lead:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este lead?')) return
    try {
      await fetch(`/api/leads/${id}`, { method: 'DELETE' })
      fetchLeads()
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'primary' | 'info' | 'warning' | 'success'> = {
      nuevo: 'primary',
      contactado: 'info',
      interesado: 'warning',
      cerrado: 'success',
    }
    const labels: Record<string, string> = {
      nuevo: 'Nuevo',
      contactado: 'Contactado',
      interesado: 'Interesado',
      cerrado: 'Cerrado',
    }
    return <Badge variant={variants[status] || 'default'}>{labels[status] || status}</Badge>
  }

  const getInterestLabel = (value: string | null) => {
    if (!value) return '-'
    const found = interestOptions.find(o => o.value === value)
    return found?.label || value
  }

  const filteredLeads = filter === 'all' ? leads : leads.filter(l => l.status === filter)

  // Pipeline counts
  const pipelineCounts = {
    nuevo: leads.filter(l => l.status === 'nuevo').length,
    contactado: leads.filter(l => l.status === 'contactado').length,
    interesados: leads.filter(l => l.status === 'interesado').length,
    cerrado: leads.filter(l => l.status === 'cerrado').length,
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[#fafafa]">Leads</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : 'Nuevo Lead'}
        </Button>
      </div>

      {/* Pipeline */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <Card className={filter === 'nuevo' ? 'border-[#14b8a6]' : ''}>
          <CardContent className="pt-4 cursor-pointer" onClick={() => setFilter(filter === 'nuevo' ? 'all' : 'nuevo')}>
            <p className="text-sm text-[#a3a3a3]">Nuevos</p>
            <p className="text-2xl font-bold text-[#14b8a6]">{pipelineCounts.nuevo}</p>
          </CardContent>
        </Card>
        <Card className={filter === 'contactado' ? 'border-[#6366f1]' : ''}>
          <CardContent className="pt-4 cursor-pointer" onClick={() => setFilter(filter === 'contactado' ? 'all' : 'contactado')}>
            <p className="text-sm text-[#a3a3a3]">Contactados</p>
            <p className="text-2xl font-bold text-[#6366f1]">{pipelineCounts.contactado}</p>
          </CardContent>
        </Card>
        <Card className={filter === 'interesado' ? 'border-[#f59e0b]' : ''}>
          <CardContent className="pt-4 cursor-pointer" onClick={() => setFilter(filter === 'interesado' ? 'all' : 'interesado')}>
            <p className="text-sm text-[#a3a3a3]">Interesados</p>
            <p className="text-2xl font-bold text-[#f59e0b]">{pipelineCounts.interesados}</p>
          </CardContent>
        </Card>
        <Card className={filter === 'cerrado' ? 'border-[#22c55e]' : ''}>
          <CardContent className="pt-4 cursor-pointer" onClick={() => setFilter(filter === 'cerrado' ? 'all' : 'cerrado')}>
            <p className="text-sm text-[#a3a3a3]">Cerrados</p>
            <p className="text-2xl font-bold text-[#22c55e]">{pipelineCounts.cerrado}</p>
          </CardContent>
        </Card>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Nuevo Lead</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Nombre"
                  placeholder="Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Teléfono"
                  placeholder="809 123 4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Email"
                  placeholder="juan@email.com"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <Select
                  label="Interés"
                  options={interestOptions}
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                />
              </div>
              <Select
                label="Estado"
                options={statusOptions}
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              />
              <Input
                label="Notas"
                placeholder="Notas adicionales..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
              <Button type="submit">Guardar Lead</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-[#a3a3a3]">Cargando...</p>
      ) : filteredLeads.length === 0 ? (
        <p className="text-[#525252]">No hay leads{filter !== 'all' ? ' en esta etapa' : ''}.</p>
      ) : (
        <Card>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#262626]">
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Nombre</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Teléfono</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Interés</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Estado</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Fecha</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-[#a3a3a3]">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-[#262626] last:border-0">
                    <td className="px-6 py-4">
                      <div className="text-[#fafafa] font-medium">{lead.name}</div>
                      {lead.email && <div className="text-sm text-[#525252]">{lead.email}</div>}
                    </td>
                    <td className="px-6 py-4 text-[#a3a3a3]">{lead.phone}</td>
                    <td className="px-6 py-4 text-[#a3a3a3]">{getInterestLabel(lead.interest)}</td>
                    <td className="px-6 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead, e.target.value)}
                        className="bg-[#171717] border border-[#262626] rounded px-2 py-1 text-sm text-[#fafafa]"
                      >
                        {statusOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-[#525252] text-sm">
                      {new Date(lead.createdAt).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button size="sm" variant="ghost" className="text-[#ef4444]" onClick={() => handleDelete(lead.id)}>
                        Eliminar
                      </Button>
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
