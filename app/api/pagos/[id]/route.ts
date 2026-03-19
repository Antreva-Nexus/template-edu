import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: { student: true }
    })
    if (!payment) {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 })
    }
    return NextResponse.json(payment)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching payment' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const payment = await prisma.payment.update({
      where: { id },
      data: {
        amount: body.amount ? parseFloat(body.amount) : undefined,
        dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
        status: body.status,
        currency: body.currency,
        description: body.description,
      }
    })
    return NextResponse.json(payment)
  } catch (error) {
    return NextResponse.json({ error: 'Error updating payment' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.payment.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Error deleting payment' }, { status: 500 })
  }
}
