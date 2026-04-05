'use client'
// components/panels/GaugePanel.tsx
import Panel from './Panel'
import { CTU0_PV } from '@/lib/constants'
import { Hash } from 'lucide-react'

export default function GaugePanel({ value, onReset }: { value: number; onReset?: () => void }) {
  // FIX: guard against NaN / undefined from InfluxDB returning no data yet
  const safeValue = (typeof value === 'number' && isFinite(value)) ? value : 0

  const pct    = Math.min(safeValue / CTU0_PV, 1)
  const total  = 267
  const offset = total - pct * total
  const colorCls = pct > 0.8 ? 'text-[#f2cc0c]' : pct > 0.4 ? 'text-[#73bf69]' : 'text-[#5794f2]'
  const arcColor = pct > 0.8 ? '#f2cc0c'         : pct > 0.4 ? '#73bf69'         : '#5794f2'

  return (
    <Panel title="Bottle Counter" meta={`CTU0 · PV=${CTU0_PV}`} colorBar="blue">
      <div className="flex flex-col items-center px-4 pb-3 pt-1">
        <svg width="200" height="105" viewBox="0 0 200 105" className="overflow-visible">
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#5794f2"/>
              <stop offset="50%"  stopColor="#73bf69"/>
              <stop offset="100%" stopColor="#f2cc0c"/>
            </linearGradient>
          </defs>
          {/* Track */}
          <path d="M18,100 A82,82 0 0,1 182,100" fill="none" stroke="#2c3239" strokeWidth="12" strokeLinecap="round"/>
          {/* Value arc */}
          <path d="M18,100 A82,82 0 0,1 182,100" fill="none"
            stroke={pct > 0 ? 'url(#gaugeGrad)' : '#2c3239'}
            strokeWidth="12" strokeLinecap="round"
            strokeDasharray={total} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)' }}
          />
          {/* Center big number */}
          <text x="100" y="84" fill={arcColor} fontSize="32" fontFamily="'Roboto Mono',monospace"
            fontWeight="300" textAnchor="middle" style={{ transition: 'fill 0.3s' }}>
            {safeValue}
          </text>
          <text x="18"  y="108" fill="#545f6d" fontSize="9" fontFamily="monospace">0</text>
          <text x="182" y="108" fill="#545f6d" fontSize="9" fontFamily="monospace" textAnchor="end">{CTU0_PV}</text>
        </svg>

        <div className="text-[11px] text-[#8e9baa] -mt-1">bottleCounter · /api/data</div>
        <div className="text-[10px] text-[#545f6d] font-mono mt-1">
          {Math.round(safeValue * 1.8)} bottles/hr est.
        </div>

        {onReset && (
          <button
            onClick={onReset}
            className="mt-2 flex items-center gap-1 text-[10px] text-[#545f6d] hover:text-[#8e9baa] border border-[#2c3239] hover:border-[#34404a] px-2 py-1 rounded-sm transition-all font-mono"
          >
            <Hash size={10}/> Reset Counter
          </button>
        )}
      </div>
    </Panel>
  )
}