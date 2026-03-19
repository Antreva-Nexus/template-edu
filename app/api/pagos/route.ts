import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const payments = await prisma.payment.findMany({
      include: { student: true },
      orderBy: { dueDate: 'asc' }
    })
    return NextResponse.json(payments)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching payments' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const payment = await prisma.payment.create({
      data: {
        studentId: body.studentId,
        amount: parseFloat(body.amount),
        dueDate: new Date(body.dueDate),
        status: body.status || 'pendiente',
        currency: body.currency || 'DOP',
        description: body.description || null,
      }
    })
    return NextResponse.json(payment, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Error creating payment' }, { status: 500 })
  }
}
