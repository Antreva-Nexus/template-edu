import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const lessonPlans = await prisma.lessonPlan.findMany({
      orderBy: { date: 'desc' },
    })
    return NextResponse.json(lessonPlans)
  } catch (error) {
    console.error('Error fetching lesson plans:', error)
    return NextResponse.json({ error: 'Error fetching lesson plans' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { subject, topic, notes, date } = body

    if (!subject || !topic || !date) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const newLessonPlan = await prisma.lessonPlan.create({
      data: {
        subject,
        topic,
        notes: notes || null,
        date: new Date(date),
      },
    })

    return NextResponse.json(newLessonPlan)
  } catch (error) {
    console.error('Error creating lesson plan:', error)
    return NextResponse.json({ error: 'Error creating lesson plan' }, { status: 500 })
  }
}
