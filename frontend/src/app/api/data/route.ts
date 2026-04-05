// src/app/api/data/route.ts
//
// BUG FIX (critical): Previously this route used an in-process store that was
// completely disconnected from the FastAPI backend. The ESP32 posts to FastAPI
// on port 8000, but the dashboard was reading from the Next.js store on port
// 3000 — two separate state stores that never synced. Fix: proxy all requests
// to the FastAPI backend using BACKEND_URL env var.

import { NextRequest, NextResponse } from 'next/server'

const BACKEND = process.env.BACKEND_URL ?? 'http://localhost:8000'

export async function GET() {
  try {
    const res = await fetch(`${BACKEND}/data`, { cache: 'no-store' })
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error('[/api/data GET] Backend unreachable:', err)
    return NextResponse.json({ error: 'Backend unreachable' }, { status: 502 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const res = await fetch(`${BACKEND}/data`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    })
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error('[/api/data POST] Backend unreachable:', err)
    return NextResponse.json({ error: 'Backend unreachable' }, { status: 502 })
  }
}