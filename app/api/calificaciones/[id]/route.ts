import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { subject, grade, term } = body

    const updated = await prisma.grade.update({
      where: { id },
      data: { subject, grade: parseFloat(grade), term },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating grade:', error)
    return NextResponse.json({ error: 'Error updating grade' }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.grade.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting grade:', error)
    return NextResponse.json({ error: 'Error deleting grade' }, { status: 500 })
  }
}
