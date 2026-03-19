import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const grades = await prisma.grade.findMany({
      include: { student: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(grades)
  } catch (error) {
    console.error('Error fetching grades:', error)
    return NextResponse.json({ error: 'Error fetching grades' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentId, subject, grade, term } = body

    if (!studentId || !subject || grade === undefined || !term) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const newGrade = await prisma.grade.create({
      data: {
        studentId,
        subject,
        grade: parseFloat(grade),
        term,
      },
    })

    return NextResponse.json(newGrade)
  } catch (error) {
    console.error('Error creating grade:', error)
    return NextResponse.json({ error: 'Error creating grade' }, { status: 500 })
  }
}
