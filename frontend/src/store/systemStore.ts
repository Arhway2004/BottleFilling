// store/systemStore.ts
import { SystemState, HistoryData } from '@/types/system'

const HISTORY_SIZE = 60

function defaultState(): SystemState {
  return {
    systemRunning: false, fault: false, emergencyStop: false,
    bottlePresent: false, bottlePositioned: false,
    fillEnable: false, fillingComplete: false,
    runLatch: false, conveyorMotor: false,
    valveOn: false, greenLED: false, yellowLED: false,
    redLED: false, buzzer: false,
    bottleCounter: 0, faultCount: 0, uptime: 0,
    lastUpdated: new Date().toISOString(),
  }
}

function defaultHistory(): HistoryData {
  return { timestamps: [], bottleCounter: [], valveOn: [], fault: [], systemRunning: [] }
}

const g = globalThis as typeof globalThis & {
  __bfsState?:    SystemState
  __bfsHistory?:  HistoryData
  __bfsInterval?: ReturnType<typeof setInterval>
}

if (!g.__bfsState)   g.__bfsState   = defaultState()
if (!g.__bfsHistory) g.__bfsHistory = defaultHistory()

export const store = {
  getState:   (): SystemState  => g.__bfsState!,
  getHistory: (): HistoryData  => g.__bfsHistory!,

  setState(partial: Partial<SystemState>) {
    g.__bfsState = { ...g.__bfsState!, ...partial, lastUpdated: new Date().toISOString() }
  },

  pushHistory() {
    const s = g.__bfsState!
    const h = g.__bfsHistory!
    h.timestamps.push(new Date().toISOString())
    h.bottleCounter.push(s.bottleCounter)
    h.valveOn.push(s.valveOn ? 1 : 0)
    h.fault.push(s.fault ? 1 : 0)
    h.systemRunning.push(s.systemRunning ? 1 : 0)
    ;(Object.keys(h) as (keyof HistoryData)[]).forEach(k => {
      if (h[k].length > HISTORY_SIZE) (h[k] as unknown[]).shift()
    })
  },

  applyPLCLogic() {
    const s = g.__bfsState!
    s.greenLED      = s.runLatch && !s.fault
    s.yellowLED     = s.valveOn
    s.redLED        = s.fault || s.emergencyStop
    s.conveyorMotor = s.runLatch && !s.fillEnable && !s.fault
  },

  reset() {
    g.__bfsState   = defaultState()
    g.__bfsHistory = defaultHistory()
  },
}

if (!g.__bfsInterval) {
  g.__bfsInterval = setInterval(() => {
    if (g.__bfsState?.systemRunning) g.__bfsState.uptime += 2
    store.pushHistory()
  }, 2000)
}