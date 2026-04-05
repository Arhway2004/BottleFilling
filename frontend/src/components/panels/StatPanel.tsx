'use client'
// components/panels/StatPanel.tsx
import Panel from './Panel'
import { LucideIcon } from 'lucide-react'

interface StatPanelProps {
  title:    string
  value:    string
  sub?:     string
  address?: string
  color:    'green' | 'yellow' | 'red' | 'blue' | 'orange' | 'dim'
  Icon?:    LucideIcon
  size?:    'sm' | 'md' | 'lg'
  onClick?: () => void
}

const colorText: Record<string, string> = {
  green: 'text-[#73bf69]', yellow: 'text-[#f2cc0c]', red: 'text-[#f2495c]',
  blue: 'text-[#5794f2]', orange: 'text-[#ff9830]', dim: 'text-[#545f6d]',
}
const tintKey: Record<string, 'green' | 'yellow' | 'red' | 'blue' | 'orange' | undefined> = {
  green: 'green', yellow: 'yellow', red: 'red', blue: 'blue', orange: 'orange', dim: undefined,
}
const barKey: Record<string, 'green' | 'yellow' | 'red' | 'blue' | 'orange' | 'dim'> = {
  green: 'green', yellow: 'yellow', red: 'red', blue: 'blue', orange: 'orange', dim: 'dim',
}
const sizeMap = { sm: 'text-[20px]', md: 'text-[26px]', lg: 'text-[34px]' }

export default function StatPanel({ title, value, sub, address, color, Icon, size = 'lg', onClick }: StatPanelProps) {
  return (
    <Panel title={title} tint={tintKey[color]} colorBar={barKey[color]} onClick={onClick}>
      <div className="flex flex-col items-center justify-center py-4 px-3 text-center min-h-[110px] gap-1">
        {Icon && (
          <div className={`mb-1 ${colorText[color]} opacity-80`}>
            <Icon size={28} strokeWidth={1.5} />
          </div>
        )}
        <div className={`font-mono font-light leading-none transition-colors duration-300 ${sizeMap[size]} ${colorText[color]}`}>
          {value}
        </div>
        <div className="text-[11px] text-[#8e9baa] mt-1 tracking-wide">{title}</div>
        {address && <div className="text-[9px] text-[#545f6d] font-mono mt-0.5">{address}</div>}
        {sub     && <div className="text-[9px] text-[#545f6d] font-mono">{sub}</div>}
      </div>
    </Panel>
  )
}