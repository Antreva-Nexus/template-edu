# Antreva Edu - CRM for Education/Tutoring

**Antreva Edu** es un sistema de gestión académica diseñado para instituciones educativas, academias y centros de tutorías. / Antreva Edu is an academic management system designed for educational institutions, academies, and tutoring centers.

---

## Características / Features

### Gestión de Estudiantes / Student Management
- Registro y perfil de estudiantes
- Información de padres/tutores
- Contacto y notas

### Calificaciones / Gradebook
- Registro de notas por estudiante
- Por materia y período académico
- Cálculo automático de promedios

### Asistencia / Attendance
- Registro diario de asistencia
- Estados: Presente, Ausente, Tardanza
- Filtrado por fecha

### Planificaciones / Lesson Plans
- Creación de planificaciones por fecha
- Tema y materia de la clase
- Notas y objetivos

### Pagos / Payments
- Seguimiento de pagos por estudiante
- Estados: Pendiente, Pagado, Vencido
- Moneda configurable

### Leads
- Captura de prospectos interesados
- Seguimiento de estado
- Notas de contacto

---

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** SQLite (desarrollo) / PostgreSQL (producción)
- **ORM:** Prisma
- **Auth:** NextAuth.js (configurable)

---

## Getting Started / Cómo Ejecutar

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/antreva-edu.git
cd antreva-edu

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL

# Run database migrations
npx prisma db push

# Start development server
npm run dev
```

### Environment Variables

```env
DATABASE_URL="file:./dev.db"
# For production with PostgreSQL (Neon):
# DATABASE_URL="postgresql://user:password@host:5432/dbname"
```

---

## Project Structure

```
antreva-edu/
├── app/
│   ├── api/              # API routes
│   │   ├── estudiantes/  # Student CRUD
│   │   ├── calificaciones/  # Grades CRUD
│   │   ├── asistencia/  # Attendance CRUD
│   │   ├── planificaciones/ # Lesson plans CRUD
│   │   ├── pagos/       # Payments CRUD
│   │   └── leads/       # Leads CRUD
│   ├── admin/           # Admin dashboard pages
│   │   ├── estudiantes/
│   │   ├── calificaciones/
│   │   ├── asistencia/
│   │   ├── planificaciones/
│   │   ├── pagos/
│   │   └── leads/
│   └── page.tsx         # Landing page
├── components/          # Reusable UI components
├── lib/                 # Utility functions
└── prisma/
    └── schema.prisma    # Database schema
```

---

## API Endpoints

### Students
- `GET /api/estudiantes` - List all students
- `POST /api/estudiantes` - Create student
- `PUT /api/estudiantes/[id]` - Update student
- `DELETE /api/estudiantes/[id]` - Delete student

### Grades
- `GET /api/calificaciones` - List all grades
- `POST /api/calificaciones` - Create grade
- `PUT /api/calificaciones/[id]` - Update grade
- `DELETE /api/calificaciones/[id]` - Delete grade

### Attendance
- `GET /api/asistencia` - List all attendances
- `POST /api/asistencia` - Create attendance
- `PUT /api/asistencia/[id]` - Update attendance
- `DELETE /api/asistencia/[id]` - Delete attendance

### Lesson Plans
- `GET /api/planificaciones` - List all lesson plans
- `POST /api/planificaciones` - Create lesson plan
- `PUT /api/planificaciones/[id]` - Update lesson plan
- `DELETE /api/planificaciones/[id]` - Delete lesson plan

---

## License

MIT License
