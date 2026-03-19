import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/Card'

const stats = [
  { label: 'Estudiantes', href: '/admin/estudiantes', color: 'text-[#14b8a6]', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
  { label: 'Calificaciones', href: '/admin/calificaciones', color: 'text-[#6366f1]', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { label: 'Asistencia', href: '/admin/asistencia', color: 'text-[#f59e0b]', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { label: 'Planificaciones', href: '/admin/planificaciones', color: 'text-[#ec4899]', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
  { label: 'Pagos', href: '/admin/pagos', color: 'text-[#8b5cf6]', icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' },
  { label: 'Leads', href: '/admin/leads', color: 'text-[#06b6d4]', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
]

export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[#fafafa] mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:border-[#14b8a6]/50 transition-colors cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-[#171717] ${stat.color}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={stat.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#fafafa]">0</p>
                    <p className="text-sm text-[#a3a3a3]">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-[#fafafa] mb-4">Actividad Reciente</h3>
            <p className="text-[#525252] text-sm">No hay actividad reciente.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-[#fafafa] mb-4">Accesos Rápidos</h3>
            <div className="space-y-2">
              <Link href="/admin/estudiantes" className="block text-[#14b8a6] hover:underline text-sm">
                → Agregar nuevo estudiante
              </Link>
              <Link href="/admin/pagos" className="block text-[#14b8a6] hover:underline text-sm">
                → Registrar pago
              </Link>
              <Link href="/admin/leads" className="block text-[#14b8a6] hover:underline text-sm">
                → Ver leads nuevos
              </Link>
              <Link href="/cotizacion" className="block text-[#14b8a6] hover:underline text-sm">
                → Nueva cotización
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
