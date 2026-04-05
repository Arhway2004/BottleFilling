// src/app/api/status/route.ts
//
// BUG FIX: Proxies to FastAPI /status instead of reading from disconnected store.

import { NextResponse } from 'next/server'

const BACKEND = process.env.BACKEND_URL ?? 'http://localhost:8000'

export async function GET() {
  try {
    const res = await fetch(`${BACKEND}/status`, { cache: 'no-store' })
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error('[/api/status GET] Backend unreachable:', err)
    return NextResponse.json({ server: 'offline', error: 'Backend unreachable' }, { status: 502 })
  }
}