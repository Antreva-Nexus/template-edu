import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { subject, topic, notes, date } = body

    const updated = await prisma.lessonPlan.update({
      where: { id },
      data: { subject, topic, notes: notes || null, date: new Date(date) },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating lesson plan:', error)
    return NextResponse.json({ error: 'Error updating lesson plan' }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.lessonPlan.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting lesson plan:', error)
    return NextResponse.json({ error: 'Error deleting lesson plan' }, { status: 500 })
  }
}
