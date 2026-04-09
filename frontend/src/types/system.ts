export interface SystemState {
  systemRunning:    boolean
  fault:            boolean
  emergencyStop:    boolean
  bottlePresent:    boolean
  bottlePositioned: boolean
  fillEnable:       boolean
  fillingComplete:  boolean
  runLatch:         boolean
  conveyorMotor:    boolean
  valveOn:          boolean
  greenLED:         boolean
  yellowLED:        boolean
  redLED:           boolean
  buzzer:           boolean
  bottleCounter:    number
  faultCount:       number
  uptime:           number
  lastUpdated:      string
}

export interface HistoryData {
  timestamps:    string[]
  bottleCounter: number[]
  valveOn:       number[]
  fault:         number[]
  systemRunning: number[]
}

export type ControlAction =
  | 'start'
  | 'stop'
  | 'reset'
  | 'estop'
  | 'counterReset'

export interface IODefinition {
  name:    string
  address: string
  type:    'BOOL' | 'INT' | 'TON' | 'CTU'
  key:     keyof SystemState
  color:   'green' | 'yellow' | 'red' | 'blue' | 'orange' | 'dim'
  rung?:   string
}

export interface FlowStep {
  label: string
  key:   keyof SystemState
  rung:  string
}