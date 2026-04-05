'use client'
// components/panels/FlowBar.tsx
import { SystemState } from '@/types/system'
import { FLOW_STEPS } from '@/lib/constants'
import { CheckCircle, Circle, AlertCircle, Loader } from 'lucide-react'

export default function FlowBar({ data }: { data: SystemState }) {
  return (
    <div className="bg-[#1f2329] border border-[#2c3239] rounded-sm mb-2">
      <div className="flex items-center px-4 py-3 gap-0 overflow-x-auto">
        {FLOW_STEPS.map((step, i) => {
          const isOn     = Boolean(data[step.key])
          const nextOn   = i < FLOW_STEPS.length - 1 && Boolean(data[FLOW_STEPS[i + 1].key])
          const isFault  = data.fault && i > 0
          const isDone   = isOn && nextOn
          const isActive = isOn && !nextOn && !isFault

          return (
            <div key={step.label} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col items-center gap-1.5 min-w-[80px] px-1">
                {/* Icon */}
                <div className={`transition-all duration-400 ${
                  isFault  ? 'text-[#f2495c]' :
                  isDone   ? 'text-[#73bf69]' :
                  isActive ? 'text-[#5794f2]' :
                             'text-[#2c3239]'
                }`}>
                  {isFault  ? <AlertCircle size={26} strokeWidth={1.5}/> :
                   isDone   ? <CheckCircle size={26} strokeWidth={1.5}/> :
                   isActive ? <Loader size={26} strokeWidth={1.5} className="animate-spin" style={{ animationDuration: '2s' }}/> :
                              <Circle size={26} strokeWidth={1}/>
                  }
                </div>
                {/* Step number + label */}
                <div className="text-center">
                  <div className={`text-[8px] font-mono font-bold tracking-widest transition-colors ${
                    isFault ? 'text-[#f2495c]' : isDone ? 'text-[#73bf69]' : isActive ? 'text-[#5794f2]' : 'text-[#2c3239]'
                  }`}>{step.rung}</div>
                  <div className={`text-[9px] uppercase tracking-wide leading-snug transition-colors mt-0.5 ${
                    isFault ? 'text-[#f2495c]' : isDone ? 'text-[#73bf69]' : isActive ? 'text-[#5794f2]' : 'text-[#545f6d]'
                  }`}>{step.label}</div>
                </div>
              </div>

              {/* Connector line */}
              {i < FLOW_STEPS.length - 1 && (
                <div className={`flex-1 h-[2px] min-w-[10px] transition-all duration-500 rounded-full ${
                  isFault ? 'bg-[#f2495c]' : isDone ? 'bg-[#73bf69]' : isActive ? 'bg-gradient-to-r from-[#5794f2] to-[#2c3239]' : 'bg-[#2c3239]'
                }`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}