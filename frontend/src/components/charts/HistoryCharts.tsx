'use client'
// components/charts/HistoryCharts.tsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Panel from '@/components/panels/Panel'
import { HistoryData } from '@/types/system'

function buildRows(h: HistoryData) {
  return Array.from({ length: h.timestamps.length }, (_, i) => ({
    t: h.timestamps[i] ? new Date(h.timestamps[i]).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '',
    bottles: h.bottleCounter[i] ?? 0,
    valve:   h.valveOn[i]       ?? 0,
    fault:   h.fault[i]         ?? 0,
  }))
}

const ttStyle  = { backgroundColor: '#1a1d21', border: '1px solid #2c3239', borderRadius: 2, fontSize: 11, fontFamily: 'monospace', color: '#d0d7de' }
const tickFont = { fill: '#545f6d', fontSize: 9, fontFamily: 'monospace' }

interface ChartProps { rows: ReturnType<typeof buildRows>; dataKey: string; color: string; gradId: string; domain?: [number,number]; stepped?: boolean }

function MiniChart({ rows, dataKey, color, gradId, domain, stepped }: ChartProps) {
  return (
    <ResponsiveContainer width="100%" height={90}>
      <AreaChart data={rows} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.22}/>
            <stop offset="95%" stopColor={color} stopOpacity={0.02}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="2 4" stroke="#1e2530" vertical={false} />
        <XAxis dataKey="t" tick={tickFont} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={50} />
        <YAxis tick={tickFont} tickLine={false} axisLine={false} domain={domain} />
        <Tooltip contentStyle={ttStyle} labelStyle={{ color: '#8e9baa' }} cursor={{ stroke: '#2c3239', strokeWidth: 1 }} />
        <Area type={stepped ? 'stepAfter' : 'monotone'} dataKey={dataKey}
          stroke={color} strokeWidth={1.5} fill={`url(#${gradId})`}
          dot={false} activeDot={{ r: 3, fill: color, strokeWidth: 0 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export default function HistoryCharts({ history }: { history: HistoryData }) {
  const rows = buildRows(history)
  return (
    <div className="grid grid-cols-3 gap-2 max-[900px]:grid-cols-1">
      <Panel title="Bottle Count History" meta="bottleCounter">
        <div className="px-3 pb-3 pt-1"><MiniChart rows={rows} dataKey="bottles" color="#5794f2" gradId="gradB" /></div>
      </Panel>
      <Panel title="Valve / Fill Activity" meta="valveOn · fillEnable">
        <div className="px-3 pb-3 pt-1"><MiniChart rows={rows} dataKey="valve" color="#f2cc0c" gradId="gradV" domain={[0,1]} stepped /></div>
      </Panel>
      <Panel title="Fault Events" meta="fault · emergencyStop">
        <div className="px-3 pb-3 pt-1"><MiniChart rows={rows} dataKey="fault" color="#f2495c" gradId="gradF" domain={[0,1]} stepped /></div>
      </Panel>
    </div>
  )
}