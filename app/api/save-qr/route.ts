// app/api/save-qr/route.ts
import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import QrLog from '@/models/QrLog'

export async function POST(request: Request) {
  try {
    // 1. DB 연결
    await connectDB()

    // 2. 데이터 받기
    const body = await request.json()

    console.log('👉 서버가 받은 데이터 전체:', body)

    let realData
    if (typeof body.data === 'string') {
      realData = JSON.parse(body.data)
    } else {
      realData = body
    }

    const { productName, entryDate, expireDate, quantity } = realData

    // 3. 몽고DB에 저장
    const newLog = await QrLog.create({
      productName,
      entryDate,
      expireDate,
      quantity: Number(quantity),
    })

    console.log('MongoDB 저장 완료:', newLog)

    return NextResponse.json({ message: '저장 성공', result: newLog })
  } catch (error) {
    console.error('저장 에러:', error)
    return NextResponse.json({ error: '저장 실패' }, { status: 500 })
  }
}
