'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'

interface Student {
  id: string
  name: string
}

interface Payment {
  id: string
  studentId: string
  amount: number
  dueDate: string
  status: string
  currency: string
  description: string | null
  student?: Student
}

interface StudentWithPayments extends Student {
  payments: Payment[]
}

const statusOptions = [
  { value: 'pendiente', label: 'Pendiente' },
  { value: 'pagado', label: 'Pagado' },
  { value: 'vencido', label: 'Vencido' },
]

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    studentId: '',
    amount: '',
    dueDate: '',
    status: 'pendiente',
    currency: 'DOP',
    description: '',
  })

  const fetchData = async () => {
    try {
      const [paymentsRes, studentsRes] = await Promise.all([
        fetch('/api/pagos'),
        fetch('/api/estudiantes'),
      ])
      setPayments(await paymentsRes.json())
      setStudents(await studentsRes.json())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/pagos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        fetchData()
        setShowForm(false)
        setFormData({ studentId: '', amount: '', dueDate: '', status: 'pendiente', currency: 'DOP', description: '' })
      }
    } catch (error) {
      console.error('Error creating payment:', error)
    }
  }

  const handleStatusChange = async (payment: Payment, newStatus: string) => {
    try {
      await fetch(`/api/pagos/${payment.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      fetchData()
    } catch (error) {
      console.error('Error updating payment:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este pago?')) return
    try {
      await fetch(`/api/pagos/${id}`, { method: 'DELETE' })
      fetchData()
    } catch (error) {
      console.error('Error deleting payment:', error)
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'warning' | 'success' | 'error'> = {
      pendiente: 'warning',
      pagado: 'success',
      vencido: 'error',
    }
    return <Badge variant={variants[status] || 'default'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
  }

  const studentOptions = [
    { value: '', label: 'Selecciona estudiante' },
    ...students.map((s) => ({ value: s.id, label: s.name })),
  ]

  // Calculate totals
  const totalPendiente = payments.filter(p => p.status === 'pendiente').reduce((sum, p) => sum + p.amount, 0)
  const totalPagado = payments.filter(p => p.status === 'pagado').reduce((sum, p) => sum + p.amount, 0)
  const totalVencido = payments.filter(p => p.status === 'vencido').reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[#fafafa]">Pagos</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : 'Registrar Pago'}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-[#a3a3a3]">Pendiente</p>
            <p className="text-2xl font-bold text-[#f59e0b]">RD$ {totalPendiente.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-[#a3a3a3]">Pagado</p>
            <p className="text-2xl font-bold text-[#22c55e]">RD$ {totalPagado.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-[#a3a3a3]">Vencido</p>
            <p className="text-2xl font-bold text-[#ef4444]">RD$ {totalVencido.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {showForm && students.length === 0 ? (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="text-[#a3a3a3]">No hay estudiantes registrados. Agrega uno primero.</p>
          </CardContent>
        </Card>
      ) : showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Nuevo Pago</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Select
                label="Estudiante"
                options={studentOptions}
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                required
              />
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Monto"
                  placeholder="1500"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
                <Input
                  label="Fecha de vencimiento"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Select
                  label="Estado"
                  options={statusOptions}
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                />
                <Input
                  label="Descripción"
                  placeholder="Mensualidad de..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <Button type="submit">Guardar Pago</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-[#a3a3a3]">Cargando...</p>
      ) : payments.length === 0 ? (
        <p className="text-[#525252]">No hay pagos registrados.</p>
      ) : (
        <Card>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#262626]">
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Estudiante</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Monto</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Vencimiento</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Estado</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-[#a3a3a3]">Descripción</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-[#a3a3a3]">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-[#262626] last:border-0">
                    <td className="px-6 py-4 text-[#fafafa]">{payment.student?.name || '-'}</td>
                    <td className="px-6 py-4 text-[#fafafa]">RD$ {payment.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-[#a3a3a3]">
                      {new Date(payment.dueDate).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={payment.status}
                        onChange={(e) => handleStatusChange(payment, e.target.value)}
                        className="bg-[#171717] border border-[#262626] rounded px-2 py-1 text-sm text-[#fafafa]"
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="pagado">Pagado</option>
                        <option value="vencido">Vencido</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-[#525252] text-sm">{payment.description || '-'}</td>
                    <td className="px-6 py-4 text-right">
                      <Button size="sm" variant="ghost" className="text-[#ef4444]" onClick={() => handleDelete(payment.id)}>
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
