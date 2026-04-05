'use client'
// components/panels/LedTowerPanel.tsx
import Panel from './Panel'
import { Circle } from 'lucide-react'

interface LedTowerPanelProps { greenLED: boolean; yellowLED: boolean; redLED: boolean }

export default function LedTowerPanel({ greenLED, yellowLED, redLED }: LedTowerPanelProps) {
  return (
    <Panel title="LED Indicator Tower" meta="Rung 11">
      <div className="flex flex-col divide-y divide-[#2c3239] pb-0">
        <LedRow color="G" on={greenLED}  name="GREEN"  meaning="System Running (RunLatch ON)"  address="greenLED · %QX0.2 · GPIO21" />
        <LedRow color="Y" on={yellowLED} name="YELLOW" meaning="Filling In Progress (ValveOn)" address="yellowLED · %QX0.3 · GPIO22" />
        <LedRow color="R" on={redLED}    name="RED"    meaning="Fault / Emergency Stop"        address="redLED · %QX0.4 · GPIO23" />
      </div>
    </Panel>
  )
}

const configs: Record<string, { on: string; off: string; badge: string; text: string }> = {
  G: {
    on:    'border-[#73bf69] bg-[#1a3d17] shadow-[0_0_18px_rgba(115,191,105,0.6),0_0_40px_rgba(115,191,105,0.2)]',
    off:   'border-[#2c3239] bg-[#161a1d]',
    badge: 'border-[#73bf69] text-[#73bf69] bg-[rgba(115,191,105,0.1)]',
    text:  'text-[#73bf69]',
  },
  Y: {
    on:    'border-[#f2cc0c] bg-[#3d3000] shadow-[0_0_18px_rgba(242,204,12,0.6),0_0_40px_rgba(242,204,12,0.2)]',
    off:   'border-[#2c3239] bg-[#161a1d]',
    badge: 'border-[#f2cc0c] text-[#f2cc0c] bg-[rgba(242,204,12,0.1)]',
    text:  'text-[#f2cc0c]',
  },
  R: {
    on:    'border-[#f2495c] bg-[#3d0f15] shadow-[0_0_18px_rgba(242,73,92,0.6),0_0_40px_rgba(242,73,92,0.2)]',
    off:   'border-[#2c3239] bg-[#161a1d]',
    badge: 'border-[#f2495c] text-[#f2495c] bg-[rgba(242,73,92,0.1)]',
    text:  'text-[#f2495c]',
  },
}

function LedRow({ color, on, name, meaning, address }: {
  color: 'G' | 'Y' | 'R'; on: boolean; name: string; meaning: string; address: string
}) {
  const cfg = configs[color]
  return (
    <div className={`flex items-center gap-3 px-3 py-3 transition-colors ${on ? 'bg-[rgba(255,255,255,0.015)]' : ''}`}>
      {/* Bulb */}
      <div className={`w-9 h-9 rounded-full border-2 flex-shrink-0 relative transition-all duration-500 ${on ? cfg.on : cfg.off} ${on && color === 'R' ? 'animate-pulse' : ''}`}>
        <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 rounded-full bg-white/20" />
        <div className={`absolute inset-0 rounded-full transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25), transparent 65%)` }} />
      </div>
      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className={`text-[13px] font-semibold tracking-wide transition-colors ${on ? cfg.text : 'text-[#8e9baa]'}`}>{name}</div>
        <div className="text-[10px] text-[#8e9baa] mt-0.5 truncate">{meaning}</div>
        <div className="text-[9px] text-[#545f6d] font-mono mt-0.5">{address}</div>
      </div>
      {/* Badge */}
      <div className={`text-[10px] font-mono px-2 py-1 rounded-sm border transition-all flex-shrink-0 ${on ? cfg.badge : 'border-[#2c3239] text-[#545f6d]'}`}>
        {on ? 'ON' : 'OFF'}
      </div>
    </div>
  )
}