// src/app/api/control/route.ts
//
// BUG FIX (critical): Same disconnected-store bug as /api/data.
// Now proxies control actions to the FastAPI backend.

import { NextRequest, NextResponse } from 'next/server'

const BACKEND = process.env.BACKEND_URL ?? 'http://localhost:8000'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const res = await fetch(`${BACKEND}/control`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch (err) {
    console.error('[/api/control POST] Backend unreachable:', err)
    return NextResponse.json({ error: 'Backend unreachable' }, { status: 502 })
  }
}