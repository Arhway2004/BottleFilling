'use client'
// components/panels/Panel.tsx
import { MoreHorizontal } from 'lucide-react'

interface PanelProps {
  title:      string
  meta?:      string
  children:   React.ReactNode
  tint?:      'green' | 'yellow' | 'red' | 'blue' | 'orange'
  colorBar?:  'green' | 'yellow' | 'red' | 'blue' | 'orange' | 'dim'
  className?: string
  onClick?:   () => void
}

const tintMap: Record<string, string> = {
  green:  'bg-gradient-to-br from-[#1f2329] via-[#1f2329] to-[rgba(115,191,105,0.08)]',
  yellow: 'bg-gradient-to-br from-[#1f2329] via-[#1f2329] to-[rgba(242,204,12,0.07)]',
  red:    'bg-gradient-to-br from-[#1f2329] via-[#1f2329] to-[rgba(242,73,92,0.09)]',
  blue:   'bg-gradient-to-br from-[#1f2329] via-[#1f2329] to-[rgba(87,148,242,0.07)]',
  orange: 'bg-gradient-to-br from-[#1f2329] via-[#1f2329] to-[rgba(255,152,48,0.08)]',
}
const barMap: Record<string, string> = {
  green: 'bg-[#73bf69]', yellow: 'bg-[#f2cc0c]', red: 'bg-[#f2495c]',
  blue: 'bg-[#5794f2]', orange: 'bg-[#ff9830]', dim: 'bg-[#2c3239]',
}

export default function Panel({ title, meta, children, tint, colorBar = 'dim', className = '', onClick }: PanelProps) {
  return (
    <div
      onClick={onClick}
      className={`${tint ? tintMap[tint] : 'bg-[#1f2329]'} border border-[#2c3239] rounded-sm overflow-hidden hover:border-[#34404a] transition-all group ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="flex items-center justify-between px-3 pt-2.5 pb-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[12px] font-medium text-[#8e9baa] truncate">{title}</span>
          {meta && <span className="text-[10px] text-[#545f6d] font-mono truncate">{meta}</span>}
        </div>
        <MoreHorizontal size={14} className="text-[#545f6d] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer flex-shrink-0 hover:text-[#d0d7de]" />
      </div>
      {children}
      <div className={`h-[3px] w-full transition-all duration-300 ${barMap[colorBar]}`} />
    </div>
  )
}