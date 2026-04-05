'use client'
// lib/useSystemData.ts

import { useState, useEffect, useCallback, useRef } from 'react'
import { SystemState, HistoryData } from '@/types/system'
import { POLL_INTERVAL_MS } from '@/lib/constants'

const DEFAULT_STATE: SystemState = {
  systemRunning: false, fault: false, emergencyStop: false,
  bottlePresent: false, bottlePositioned: false,
  fillEnable: false, fillingComplete: false,
  runLatch: false, conveyorMotor: false,
  valveOn: false, greenLED: false, yellowLED: false,
  redLED: false, buzzer: false,
  bottleCounter: 0, faultCount: 0, uptime: 0, lastUpdated: '',
}

const DEFAULT_HISTORY: HistoryData = {
  timestamps: [], bottleCounter: [], valveOn: [], fault: [], systemRunning: [],
}

export function useSystemData() {
  const [data,       setData]       = useState<SystemState>(DEFAULT_STATE)
  const [history,    setHistory]    = useState<HistoryData>(DEFAULT_HISTORY)
  const [connected,  setConnected]  = useState(false)
  const [simRunning, setSimRunning] = useState(false)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/data', { cache: 'no-store' })
      if (!res.ok) throw new Error()
      setData(await res.json())
      setConnected(true)
    } catch { setConnected(false) }
  }, [])

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch('/api/history', { cache: 'no-store' })
      if (!res.ok) return
      setHistory(await res.json())
    } catch {}
  }, [])

  const sendControl = useCallback(async (action: string) => {
    try {
      await fetch('/api/control', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })
      await fetchData()
    } catch {}
  }, [fetchData])

  const postState = useCallback(async (payload: Partial<SystemState>) => {
    await fetch('/api/data', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  }, [])

  const simulateCycle = useCallback(async () => {
    if (simRunning) return
    setSimRunning(true)
    const delay = (ms: number) => new Promise(r => setTimeout(r, ms))
    try {
      await sendControl('start'); await delay(600)
      await postState({ bottlePresent: true }); await delay(700); await fetchData()
      await postState({ bottlePositioned: true }); await delay(700); await fetchData()
      await postState({ fillEnable: true, valveOn: true }); await delay(700); await fetchData()
      await delay(600); await fetchData()
      const cur = await fetch('/api/data').then(r => r.json()) as SystemState
      await postState({ fillingComplete: true, valveOn: false, fillEnable: false, bottleCounter: cur.bottleCounter + 1, buzzer: true })
      await delay(700); await fetchData()
      await postState({ buzzer: false }); await delay(600); await fetchData()
      await postState({ bottlePresent: false, bottlePositioned: false, fillingComplete: false })
      await delay(700); await fetchData(); await fetchHistory()
    } finally { setSimRunning(false) }
  }, [simRunning, sendControl, postState, fetchData, fetchHistory])

  useEffect(() => {
    fetchData(); fetchHistory()
    pollRef.current = setInterval(fetchData, POLL_INTERVAL_MS)
    const hInterval = setInterval(fetchHistory, POLL_INTERVAL_MS * 2)
    return () => { if (pollRef.current) clearInterval(pollRef.current); clearInterval(hInterval) }
  }, [fetchData, fetchHistory])

  return { data, history, connected, simRunning, sendControl, simulateCycle, refresh: fetchData }
}