'use client'
// app/page.tsx

import Navbar        from '@/components/layout/Navbar'
import RowHeader     from '@/components/layout/RowHeader'
import Footer        from '@/components/layout/Footer'
import FlowBar       from '@/components/panels/FlowBar'
import StatPanel     from '@/components/panels/StatPanel'
import GaugePanel    from '@/components/panels/GaugePanel'
import LedTowerPanel from '@/components/panels/LedTowerPanel'
import BuzzerPanel   from '@/components/panels/BuzzerPanel'
import IOTablePanel  from '@/components/panels/IOTablePanel'
import HistoryCharts from '@/components/charts/HistoryCharts'
import { useSystemData } from '@/lib/useSystemData'

import {
  Power, AlertTriangle, ShieldAlert,
  Package, MapPin, Droplets, ToggleRight,
} from 'lucide-react'

export default function DashboardPage() {
  const {
    data, history, connected, simRunning,
    sendControl, simulateCycle, refresh,
  } = useSystemData()

  return (
    <div className="flex flex-col min-h-screen bg-[#0d1017]">

      {/* Single combined HMI header — identity + all controls */}
      <Navbar
        connected={connected}
        simRunning={simRunning}
        onControl={sendControl}
        onSimulate={simulateCycle}
        onRefresh={refresh}
        lastUpdated={data.lastUpdated}
      />

      <main className="flex-1 px-3 pt-3 pb-8 overflow-x-hidden">

        {/* ── PROCESS FLOW ── */}
        <RowHeader title="Process Flow" meta="Ladder Rung Trace · R1 → R15" />
        <FlowBar data={data} />

        {/* ── SYSTEM STATUS ── */}
        <RowHeader title="System Status" meta="Stat panels · Value mappings · 1=ON  0=OFF" />
        <div className="grid grid-cols-5 gap-2 mb-2 max-[1200px]:grid-cols-3 max-[700px]:grid-cols-2">

          <StatPanel
            title="System Running"
            value={data.systemRunning ? 'Running' : 'Stopped'}
            color={data.systemRunning && !data.fault ? 'green' : 'dim'}
            Icon={Power}
            address="%QX0.0 · RunLatch"
            sub="Rung 1 · seal-in circuit"
            size="lg"
            onClick={() => data.systemRunning ? sendControl('stop') : sendControl('start')}
          />

          <StatPanel
            title="Fault"
            value={data.fault ? 'FAULT' : 'OK'}
            color={data.fault ? 'red' : 'dim'}
            Icon={AlertTriangle}
            address="%MX0.1"
            sub="Rung 5/6 · set / reset"
            size="lg"
            onClick={() => data.fault && sendControl('reset')}
          />

          <StatPanel
            title="Emergency Stop"
            value={data.emergencyStop ? 'TRIGGERED' : 'Clear'}
            color={data.emergencyStop ? 'red' : 'dim'}
            Icon={ShieldAlert}
            address="%IX0.2 · GPIO25"
            sub="Rung 4 · NC contact"
            size="lg"
            onClick={() => data.emergencyStop ? sendControl('reset') : sendControl('estop')}
          />

          {/* Gauge — spans 2 cols */}
          <div className="col-span-2 max-[700px]:col-span-2">
            <GaugePanel
              value={data.bottleCounter}
              onReset={() => sendControl('counterReset')}
            />
          </div>
        </div>

        {/* ── SENSORS & FILL ── */}
        <RowHeader title="Sensors & Fill Process" meta="Stat panels · Icon overrides · Boolean 1/0" />
        <div className="grid grid-cols-4 gap-2 mb-2 max-[1100px]:grid-cols-2 max-[500px]:grid-cols-1">

          <StatPanel
            title="Bottle Detected"
            value={data.bottlePresent ? 'Yes' : 'No'}
            color={data.bottlePresent ? 'green' : 'dim'}
            Icon={Package}
            address="%IX0.4 · HC-SR04"
            sub="GPIO5/18 · threshold <15cm"
            size="md"
          />

          <StatPanel
            title="Bottle In Position"
            value={data.bottlePositioned ? 'Yes' : 'No'}
            color={data.bottlePositioned ? 'blue' : 'dim'}
            Icon={MapPin}
            address="%IX0.5 · GPIO19"
            sub="PositionSensor · digital"
            size="md"
          />

          <StatPanel
            title="Filling Status"
            value={
              data.fillingComplete ? 'Complete' :
              data.fillEnable      ? 'Filling…'  : 'Idle'
            }
            color={
              data.fillingComplete ? 'green'  :
              data.fillEnable      ? 'yellow' : 'dim'
            }
            Icon={Droplets}
            address="fillEnable / fillingComplete"
            sub="TON1 · 5000ms fill timer"
            size="md"
          />

          <StatPanel
            title="Valve"
            value={data.valveOn ? 'Open' : 'Closed'}
            color={data.valveOn ? 'yellow' : 'dim'}
            Icon={ToggleRight}
            address="%QX0.1 · GPIO26"
            sub="FillingValve relay · Rung 9"
            size="md"
          />
        </div>

        {/* ── INDICATORS & IO ── */}
        <RowHeader title="Indicators & I/O Monitor" meta="LED tower · Buzzer · Variable address table" />
        <div
          className="grid gap-2 mb-2"
          style={{ gridTemplateColumns: '1fr 2fr 190px' }}
        >
          <LedTowerPanel
            greenLED={data.greenLED}
            yellowLED={data.yellowLED}
            redLED={data.redLED}
          />
          <IOTablePanel data={data} />
          <BuzzerPanel active={data.buzzer} />
        </div>

        {/* ── HISTORY ── */}
        <RowHeader title="History" meta="Time series · /api/history · Auto-refresh 4s" />
        <HistoryCharts history={history} />

      </main>

      <Footer
        lastUpdated={data.lastUpdated}
        faultCount={data.faultCount}
        uptime={data.uptime}
      />
    </div>
  )
}