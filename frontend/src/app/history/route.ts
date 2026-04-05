// src/app/api/history/route.ts
//
// BUG FIX (critical): Same disconnected-store bug as /api/data.
// Now proxies history queries to the FastAPI backend (which reads InfluxDB).

import { NextResponse } from 'next/server'

const BACKEND = process.env.BACKEND_URL ?? 'http://localhost:8000'

export async function GET() {
  try {
    const res = await fetch(`${BACKEND}/history`, { cache: 'no-store' })
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error('[/api/history GET] Backend unreachable:', err)
    // Return empty history shape so charts don't crash
    return NextResponse.json({
      timestamps:    [],
      bottleCounter: [],
      valveOn:       [],
      fault:         [],
      systemRunning: [],
    }, { status: 502 })
  }
}