'use client'
// components/panels/IOTablePanel.tsx
import Panel from './Panel'
import { SystemState } from '@/types/system'
import { IO_DEFINITIONS } from '@/lib/constants'

const colorText: Record<string, string> = {
  green: 'text-[#73bf69]', yellow: 'text-[#f2cc0c]', red: 'text-[#f2495c]',
  blue: 'text-[#5794f2]', orange: 'text-[#ff9830]', dim: 'text-[#545f6d]',
}
const badgeCls: Record<string, string> = {
  green:  'bg-[rgba(115,191,105,0.12)] text-[#73bf69] border-[rgba(115,191,105,0.3)]',
  yellow: 'bg-[rgba(242,204,12,0.12)]  text-[#f2cc0c] border-[rgba(242,204,12,0.3)]',
  red:    'bg-[rgba(242,73,92,0.12)]   text-[#f2495c] border-[rgba(242,73,92,0.3)]',
  blue:   'bg-[rgba(87,148,242,0.12)]  text-[#5794f2] border-[rgba(87,148,242,0.3)]',
  orange: 'bg-[rgba(255,152,48,0.12)]  text-[#ff9830] border-[rgba(255,152,48,0.3)]',
  dim:    'bg-transparent text-[#545f6d] border-[#2c3239]',
}

export default function IOTablePanel({ data }: { data: SystemState }) {
  return (
    <Panel title="I/O Variable Monitor" meta="Live · /api/data">
      <div className="overflow-x-auto pb-1">
        <table className="w-full border-collapse text-[12px] min-w-[480px]">
          <thead>
            <tr className="border-b border-[#2c3239]">
              {['Variable', 'Address', 'Type', 'Rung', 'Value', 'State'].map(h => (
                <th key={h} className="text-left text-[10px] uppercase tracking-[0.7px] text-[#545f6d] font-medium px-3 py-2 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {IO_DEFINITIONS.map(def => {
              const raw   = data[def.key]
              const isNum = def.type === 'CTU' || def.type === 'INT'

              // FIX: guard NaN/undefined for numeric fields (bottleCounter arrives
              // as NaN from InfluxDB when no data has been written yet)
              const safeNum = isNum
                ? (typeof raw === 'number' && isFinite(raw as number) ? raw as number : 0)
                : raw

              const isOn  = isNum ? (safeNum as number) > 0 : Boolean(raw)
              const effectiveColor = isOn ? def.color : 'dim'

              return (
                <tr key={def.name} className={`border-b border-[#2c3239]/40 last:border-0 transition-colors ${isOn ? 'hover:bg-[rgba(255,255,255,0.025)]' : 'hover:bg-[rgba(255,255,255,0.01)]'}`}>
                  <td className={`px-3 py-2 font-medium transition-colors ${isOn ? colorText[def.color] : 'text-[#8e9baa]'}`}>
                    {def.name}
                  </td>
                  <td className="px-3 py-2 font-mono text-[11px] text-[#545f6d]">{def.address}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-[#545f6d]">{def.type}</td>
                  <td className="px-3 py-2 font-mono text-[10px] text-[#3a4a5a]">{def.rung ?? '—'}</td>
                  <td className={`px-3 py-2 font-mono text-[11px] font-medium ${colorText[effectiveColor]}`}>
                    {isNum ? String(safeNum) : isOn ? '1' : '0'}
                  </td>
                  <td className="px-3 py-2">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-sm border ${badgeCls[effectiveColor]}`}>
                      {isNum ? String(safeNum) : isOn ? 'TRUE' : 'FALSE'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}