'use client'
// components/layout/Navbar.tsx
// Industrial HMI top bar — operator-focused, no Grafana chrome

import {
  Play, Square, Zap, RotateCcw, RefreshCw,
  FastForward, Wifi, WifiOff, Factory,
  Activity, Clock,
} from 'lucide-react'

interface NavbarProps {
  connected:   boolean
  simRunning:  boolean
  onControl:   (action: string) => void
  onSimulate:  () => void
  onRefresh:   () => void
  lastUpdated?: string
}

export default function Navbar({
  connected, simRunning, onControl, onSimulate, onRefresh, lastUpdated,
}: NavbarProps) {
  const timeStr = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString('en-GB')
    : '--:--:--'

  return (
    <header className="sticky top-0 z-50 select-none">

      {/* ── Accent stripe ── */}
      <div className="h-[3px] bg-gradient-to-r from-transparent via-[#22c55e] to-transparent" />

      {/* ── Main HMI bar ── */}
      <div className="h-14 bg-[#0d1017] border-b border-[#1a2330] flex items-center px-5 gap-4">

        {/* LEFT — System identity */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded bg-[#141c28] border border-[#1e2d3d] flex items-center justify-center">
            <Factory size={18} className="text-[#4a9eff]" strokeWidth={1.5} />
          </div>
          <div>
            <div className="text-[15px] font-bold text-white tracking-wide leading-tight">
              Bottle Filling System
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] font-mono text-[#3a4a5a]">ESP32</span>
              <span className="text-[#1e2d3d]">·</span>
              <span className="text-[10px] font-mono text-[#3a4a5a]">FreeRTOS</span>
              <span className="text-[#1e2d3d]">·</span>
              <span className="text-[10px] font-mono text-[#22c55e]">Production</span>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="h-8 w-px bg-[#1a2330] mx-1 flex-shrink-0" />

        {/* LIVE badge */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded border flex-shrink-0 transition-all
          ${connected
            ? 'bg-[rgba(34,197,94,0.08)] border-[rgba(34,197,94,0.25)] text-[#22c55e]'
            : 'bg-[rgba(239,68,68,0.08)] border-[rgba(239,68,68,0.25)] text-[#ef4444]'
          }`}>
          {connected
            ? <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            : <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
          }
          {connected ? <Wifi size={11}/> : <WifiOff size={11}/>}
          <span className="text-[11px] font-mono font-semibold tracking-wider">
            {connected ? 'LIVE' : 'OFFLINE'}
          </span>
        </div>

        {/* Clock */}
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2e3d4d] flex-shrink-0">
          <Clock size={11} />
          <span>{timeStr}</span>
        </div>

        {/* Spacer */}
        <div className="flex-1 min-w-0" />

        {/* RIGHT — Operator controls */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Refresh */}
          <GhostBtn icon={<RefreshCw size={13}/>} label="Refresh" onClick={onRefresh} title="Poll /api/data now" />

          <div className="h-7 w-px bg-[#1a2330]" />

          {/* START */}
          <CtrlBtn
            icon={<Play size={13} fill="currentColor"/>}
            label="Start"
            onClick={() => onControl('start')}
            cls="border-[rgba(34,197,94,0.45)] text-[#22c55e] bg-[rgba(34,197,94,0.08)] hover:bg-[rgba(34,197,94,0.16)] hover:border-[#22c55e] hover:shadow-[0_0_14px_rgba(34,197,94,0.2)]"
            title="Start system — energises RunLatch"
          />

          {/* STOP */}
          <CtrlBtn
            icon={<Square size={12} fill="currentColor"/>}
            label="Stop"
            onClick={() => onControl('stop')}
            cls="border-[rgba(251,146,60,0.45)] text-[#fb923c] bg-[rgba(251,146,60,0.08)] hover:bg-[rgba(251,146,60,0.16)] hover:border-[#fb923c] hover:shadow-[0_0_14px_rgba(251,146,60,0.2)]"
            title="Stop system — de-energises RunLatch"
          />

          {/* E-STOP — red, larger, visually dominant */}
          <button
            onClick={() => onControl('estop')}
            title="Emergency Stop — immediately sets Fault latch"
            className="h-10 px-5 rounded border-2 border-[#dc2626] bg-[#dc2626] hover:bg-[#b91c1c] hover:border-[#b91c1c] active:bg-[#991b1b] text-white font-bold text-[13px] tracking-wide flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_16px_rgba(220,38,38,0.35)] hover:shadow-[0_0_24px_rgba(220,38,38,0.55)] flex-shrink-0"
          >
            <Zap size={14} fill="currentColor" />
            E-STOP
          </button>

          {/* RESET */}
          <CtrlBtn
            icon={<RotateCcw size={13}/>}
            label="Reset"
            onClick={() => onControl('reset')}
            cls="border-[rgba(168,85,247,0.35)] text-[#a855f7] bg-[rgba(168,85,247,0.08)] hover:bg-[rgba(168,85,247,0.15)] hover:border-[rgba(168,85,247,0.6)]"
            title="Reset Fault latch — operator must press Start to resume"
          />

          <div className="h-7 w-px bg-[#1a2330]" />

          {/* SIMULATE */}
          <button
            onClick={onSimulate}
            disabled={simRunning}
            title="Run a simulated fill cycle through the API"
            className={`h-9 px-3 rounded border text-[12px] font-medium flex items-center gap-1.5 transition-all flex-shrink-0
              ${simRunning
                ? 'border-[#1a2330] text-[#2e3d4d] bg-transparent cursor-not-allowed'
                : 'border-[rgba(74,158,255,0.35)] text-[#4a9eff] bg-[rgba(74,158,255,0.08)] hover:bg-[rgba(74,158,255,0.15)] hover:border-[rgba(74,158,255,0.6)] cursor-pointer'
              }`}
          >
            <FastForward size={12} className={simRunning ? 'animate-pulse' : ''} />
            <span>{simRunning ? 'Running…' : 'Simulate Cycle'}</span>
          </button>

        </div>
      </div>

      {/* ── Status ticker bar ── */}
      <div className="h-6 bg-[#080c10] border-b border-[#131c26] flex items-center px-5 gap-5 overflow-hidden">
        <Ticker label="SYSTEM"   value={connected ? 'ONLINE' : 'OFFLINE'}  ok={connected} />
        <Sep />
        <Ticker label="ENDPOINT" value="/api/data"                          ok={connected} />
        <Sep />
        <Ticker label="POLL"     value="2 s interval"                       ok />
        <Sep />
        <Ticker label="ESP32"    value="POST every 1 s"                     ok={connected} />
        <Sep />
        <Ticker label="TASKS"    value="FreeRTOS · 6 tasks"                 ok />
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#1e2d3d]">
          <Activity size={9} />
          <span>AUTOMATED BOTTLE FILLING SYSTEM — HMI CONTROL PANEL</span>
        </div>
      </div>

    </header>
  )
}

/* ── Internal helpers ── */

function CtrlBtn({ icon, label, onClick, cls, title }: {
  icon: React.ReactNode; label: string; onClick: () => void; cls: string; title?: string
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`h-9 px-3.5 rounded border text-[12px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer flex-shrink-0 ${cls}`}
    >
      {icon}<span>{label}</span>
    </button>
  )
}

function GhostBtn({ icon, label, onClick, title }: {
  icon: React.ReactNode; label: string; onClick: () => void; title?: string
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="h-9 px-3 rounded border border-[#1a2330] text-[#2e3d4d] bg-transparent hover:bg-[#141c28] hover:text-[#6a7a8a] hover:border-[#243040] text-[12px] font-medium flex items-center gap-1.5 transition-all cursor-pointer flex-shrink-0"
    >
      {icon}<span>{label}</span>
    </button>
  )
}

function Ticker({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 flex-shrink-0">
      <span className="text-[9px] font-mono tracking-widest text-[#1e2d3d] uppercase">{label}</span>
      <span className={`text-[9px] font-mono ${ok ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>{value}</span>
    </div>
  )
}

function Sep() {
  return <div className="h-2.5 w-px bg-[#131c26] flex-shrink-0" />
}