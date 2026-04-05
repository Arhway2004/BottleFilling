'use client'
// components/layout/Footer.tsx
interface FooterProps { lastUpdated: string; faultCount: number; uptime: number }

export default function Footer({ lastUpdated, faultCount, uptime }: FooterProps) {
  const fmt = lastUpdated ? new Date(lastUpdated).toLocaleTimeString('en-GB') : '--:--:--'

  // FIX: guard NaN/undefined for uptime and faultCount
  const safeUptime     = (typeof uptime === 'number' && isFinite(uptime)) ? uptime : 0
  const safeFaultCount = (typeof faultCount === 'number' && isFinite(faultCount)) ? faultCount : 0

  const uptimeFmt = safeUptime < 60
    ? `${safeUptime}s`
    : safeUptime < 3600
      ? `${Math.floor(safeUptime / 60)}m ${safeUptime % 60}s`
      : `${Math.floor(safeUptime / 3600)}h ${Math.floor((safeUptime % 3600) / 60)}m`

  return (
    <div className="flex items-center justify-between px-3 py-2 border-t border-[#2c3239] text-[10px] text-[#545f6d] font-mono">
      <span>Data source: FastAPI /data · ESP32 HTTP POST · FreeRTOS tasks</span>
      <span className="flex items-center gap-4">
        <span>Uptime: {uptimeFmt}</span>
        <span>Faults: <span className={safeFaultCount > 0 ? 'text-[#f2495c]' : ''}>{safeFaultCount}</span></span>
        <span>Updated: {fmt}</span>
      </span>
    </div>
  )
}