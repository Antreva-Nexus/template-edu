import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const attendances = await prisma.attendance.findMany({
      include: { student: true },
      orderBy: { date: 'desc' },
    })
    return NextResponse.json(attendances)
  } catch (error) {
    console.error('Error fetching attendances:', error)
    return NextResponse.json({ error: 'Error fetching attendances' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentId, date, status } = body

    if (!studentId || !date || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const newAttendance = await prisma.attendance.create({
      data: {
        studentId,
        date: new Date(date),
        status,
      },
    })

    return NextResponse.json(newAttendance)
  } catch (error) {
    console.error('Error creating attendance:', error)
    return NextResponse.json({ error: 'Error creating attendance' }, { status: 500 })
  }
}
