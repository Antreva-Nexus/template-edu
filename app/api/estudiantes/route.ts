import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(students)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching students' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const student = await prisma.student.create({
      data: {
        name: body.name,
        parentName: body.parentName || null,
        phone: body.phone,
        email: body.email || null,
        notes: body.notes || null,
      }
    })
    return NextResponse.json(student, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Error creating student' }, { status: 500 })
  }
}
