# app/schemas/response.py

from pydantic import BaseModel
from typing import Optional, List, Any, Dict


# ── Response models ──────────────────────────────────────────

class TimeValue(BaseModel):
    time: str
    value: float


class BottleCountResponse(BaseModel):
    data: List[TimeValue]


class SystemStateResponse(BaseModel):
    systemRunning:    Optional[bool]  = None
    fault:            Optional[bool]  = None
    emergencyStop:    Optional[bool]  = None
    bottlePresent:    Optional[bool]  = None
    bottlePositioned: Optional[bool]  = None
    fillEnable:       Optional[bool]  = None
    fillingComplete:  Optional[bool]  = None
    runLatch:         Optional[bool]  = None
    conveyorMotor:    Optional[bool]  = None
    valveOn:          Optional[bool]  = None
    greenLED:         Optional[bool]  = None
    yellowLED:        Optional[bool]  = None
    redLED:           Optional[bool]  = None
    buzzer:           Optional[bool]  = None
    bottleCounter:    Optional[int]   = None
    faultCount:       Optional[int]   = None
    uptime:           Optional[int]   = None
    lastUpdated:      Optional[str]   = None


# ── Request models ───────────────────────────────────────────

class SystemDataIn(BaseModel):
    """Body that ESP32 POSTs every 1 second"""
    systemRunning:    Optional[bool]  = None
    fault:            Optional[bool]  = None
    emergencyStop:    Optional[bool]  = None
    bottlePresent:    Optional[bool]  = None
    bottlePositioned: Optional[bool]  = None
    fillEnable:       Optional[bool]  = None
    fillingComplete:  Optional[bool]  = None
    runLatch:         Optional[bool]  = None
    conveyorMotor:    Optional[bool]  = None
    valveOn:          Optional[bool]  = None
    greenLED:         Optional[bool]  = None
    yellowLED:        Optional[bool]  = None
    redLED:           Optional[bool]  = None
    buzzer:           Optional[bool]  = None
    bottleCounter:    Optional[int]   = None
    faultCount:       Optional[int]   = None
    uptime:           Optional[int]   = None


class ControlActionIn(BaseModel):
    """Body for dashboard control buttons"""
    action: str  # start | stop | reset | estop | counterReset