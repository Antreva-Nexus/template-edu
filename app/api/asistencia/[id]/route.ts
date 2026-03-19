import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { date, status } = body

    const updated = await prisma.attendance.update({
      where: { id },
      data: { date: new Date(date), status },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating attendance:', error)
    return NextResponse.json({ error: 'Error updating attendance' }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.attendance.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting attendance:', error)
    return NextResponse.json({ error: 'Error deleting attendance' }, { status: 500 })
  }
}
