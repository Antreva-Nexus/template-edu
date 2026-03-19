import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const student = await prisma.student.findUnique({
      where: { id },
      include: { payments: true }
    })
    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }
    return NextResponse.json(student)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching student' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const student = await prisma.student.update({
      where: { id },
      data: {
        name: body.name,
        parentName: body.parentName || null,
        phone: body.phone,
        email: body.email || null,
        notes: body.notes || null,
      }
    })
    return NextResponse.json(student)
  } catch (error) {
    return NextResponse.json({ error: 'Error updating student' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.student.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Error deleting student' }, { status: 500 })
  }
}
