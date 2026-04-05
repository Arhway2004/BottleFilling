// lib/constants.ts
import { IODefinition, FlowStep } from '@/types/system'

export const IO_DEFINITIONS: IODefinition[] = [
  { name: 'systemRunning',    address: '%QX0.0', type: 'BOOL', key: 'systemRunning',    color: 'green',  rung: 'R1'  },
  { name: 'fault',            address: '%MX0.1', type: 'BOOL', key: 'fault',            color: 'red',    rung: 'R5'  },
  { name: 'emergencyStop',    address: '%IX0.2', type: 'BOOL', key: 'emergencyStop',    color: 'red',    rung: 'R4'  },
  { name: 'bottlePresent',    address: '%IX0.4', type: 'BOOL', key: 'bottlePresent',    color: 'green',  rung: 'R3'  },
  { name: 'bottlePositioned', address: '%IX0.5', type: 'BOOL', key: 'bottlePositioned', color: 'blue',   rung: 'R7'  },
  { name: 'fillEnable',       address: '%MX0.2', type: 'BOOL', key: 'fillEnable',       color: 'yellow', rung: 'R7'  },
  { name: 'fillingComplete',  address: '%MX0.4', type: 'BOOL', key: 'fillingComplete',  color: 'green',  rung: 'R10' },
  { name: 'valveOn',          address: '%QX0.1', type: 'BOOL', key: 'valveOn',          color: 'yellow', rung: 'R9'  },
  { name: 'conveyorMotor',    address: '%QX0.6', type: 'BOOL', key: 'conveyorMotor',    color: 'blue',   rung: 'R2'  },
  { name: 'greenLED',         address: '%QX0.2', type: 'BOOL', key: 'greenLED',         color: 'green',  rung: 'R11' },
  { name: 'yellowLED',        address: '%QX0.3', type: 'BOOL', key: 'yellowLED',        color: 'yellow', rung: 'R11' },
  { name: 'redLED',           address: '%QX0.4', type: 'BOOL', key: 'redLED',           color: 'red',    rung: 'R11' },
  { name: 'buzzer',           address: '%QX0.5', type: 'BOOL', key: 'buzzer',           color: 'orange', rung: 'R15' },
  { name: 'bottleCounter',    address: 'CTU0',   type: 'CTU',  key: 'bottleCounter',    color: 'blue',   rung: 'R13' },
]

export const FLOW_STEPS: FlowStep[] = [
  { label: 'System ON',      key: 'systemRunning',    rung: 'R1'  },
  { label: 'Conveyor Run',   key: 'conveyorMotor',    rung: 'R2'  },
  { label: 'Bottle Detect',  key: 'bottlePresent',    rung: 'R3'  },
  { label: 'In Position',    key: 'bottlePositioned', rung: 'R7'  },
  { label: 'Fill Enable',    key: 'fillEnable',       rung: 'R7'  },
  { label: 'Valve Open',     key: 'valveOn',          rung: 'R9'  },
  { label: 'Cycle Complete', key: 'fillingComplete',  rung: 'R10' },
]

export const POLL_INTERVAL_MS = 2000
export const CTU0_PV          = 9999
export const TON0_PT          = 2500
export const TON1_PT          = 5000
export const TP0_PT           = 500