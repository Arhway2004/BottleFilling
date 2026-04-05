'use client'
// components/layout/RowHeader.tsx
import { ChevronDown } from 'lucide-react'
interface RowHeaderProps { title: string; meta?: string }
export default function RowHeader({ title, meta }: RowHeaderProps) {
  return (
    <div className="flex items-center gap-2 py-1.5 px-0.5 mb-1">
      <div className="flex items-center gap-1.5 cursor-pointer group">
        <ChevronDown size={12} className="text-[#8e9baa]" />
        <span className="text-[12px] font-semibold text-[#8e9baa] uppercase tracking-[0.8px] whitespace-nowrap group-hover:text-[#d0d7de] transition-colors">
          {title}
        </span>
      </div>
      <div className="flex-1 h-px bg-[#2c3239]" />
      {meta && <span className="text-[10px] text-[#545f6d] font-mono whitespace-nowrap">{meta}</span>}
    </div>
  )
}