'use client'
// components/panels/BuzzerPanel.tsx
import Panel from './Panel'
import { Bell, BellOff } from 'lucide-react'

export default function BuzzerPanel({ active }: { active: boolean }) {
  return (
    <Panel title="Buzzer" meta="Rung 14-15" tint={active ? 'orange' : undefined} colorBar={active ? 'orange' : 'dim'}>
      <div className="flex flex-col items-center justify-center py-5 px-3 gap-3 min-h-[140px]">
        <div className={`relative flex items-center justify-center w-14 h-14 rounded-full border-2 transition-all duration-300
          ${active
            ? 'border-[#ff9830] bg-[rgba(255,152,48,0.12)] shadow-[0_0_20px_rgba(255,152,48,0.5)]'
            : 'border-[#2c3239] bg-[#161a1d]'}`}
          style={active ? { animation: 'buzzerWiggle 0.12s infinite alternate' } : {}}>
          {active
            ? <Bell size={24} className="text-[#ff9830]" strokeWidth={1.5}/>
            : <BellOff size={24} className="text-[#545f6d]" strokeWidth={1.5}/>
          }
          {active && (
            <>
              <div className="absolute inset-0 rounded-full border-2 border-[#ff9830] animate-ping opacity-30" />
              <div className="absolute -inset-2 rounded-full border border-[#ff9830] animate-ping opacity-15" />
            </>
          )}
        </div>

        <div className={`text-[22px] font-mono font-light transition-colors duration-300 ${active ? 'text-[#ff9830]' : 'text-[#545f6d]'}`}>
          {active ? 'ACTIVE' : 'Silent'}
        </div>

        <div className="text-[10px] text-[#545f6d] font-mono text-center leading-loose">
          <span className="block">buzzer · %QX0.5 · GPIO4</span>
          <span className="block">TP0 pulse · 500ms</span>
          <span className="block">Triggers on cycle complete</span>
        </div>
      </div>

      <style jsx global>{`
        @keyframes buzzerWiggle {
          from { transform: rotate(-5deg) scale(1.02); }
          to   { transform: rotate( 5deg) scale(1.02); }
        }
      `}</style>
    </Panel>
  )
}