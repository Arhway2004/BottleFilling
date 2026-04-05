# app/services/influx_service.py

from influxdb_client import InfluxDBClient, Point, WritePrecision
from influxdb_client.client.write_api import SYNCHRONOUS
from app.core.config import settings
from datetime import datetime, timezone
from typing import Any, Dict, List
import logging

logger = logging.getLogger(__name__)

# ── Client setup ─────────────────────────────────────────────
# BUG FIX: previously the InfluxDBClient was constructed at module import time.
# If the constructor raised (e.g. bad URL, missing dependency, network issue),
# uvicorn would report "Could not import module app.main" — masking the real
# error. Client is now initialised lazily on first use via _get_clients().

_client    = None
_query_api = None
_write_api = None
_init_done = False


def _get_clients():
    global _client, _query_api, _write_api, _init_done
    if _init_done:
        return _query_api, _write_api
    _init_done = True
    try:
        _client    = InfluxDBClient(
            url=settings.influx_url,
            token=settings.influx_token,
            org=settings.influx_org,
        )
        _query_api = _client.query_api()
        _write_api = _client.write_api(write_options=SYNCHRONOUS)
        logger.info(f"InfluxDB client initialised → {settings.influx_url}")
    except Exception as e:
        logger.warning(f"InfluxDB init failed: {e}")
        _client = _query_api = _write_api = None
    return _query_api, _write_api


# ── Queries ──────────────────────────────────────────────────

def query_latest_state() -> Dict[str, Any]:
    """
    GET /latest
    Returns the most recent value of every field in system_state.
    """
    query_api, _ = _get_clients()
    if not query_api:
        return {"error": "InfluxDB not connected"}

    query = f'''
    from(bucket: "{settings.influx_bucket}")
      |> range(start: -5m)
      |> filter(fn: (r) => r._measurement == "system_state")
      |> last()
    '''
    try:
        tables = query_api.query(query, org=settings.influx_org)
        result: Dict[str, Any] = {}
        for table in tables:
            for record in table.records:
                result[record.get_field()] = record.get_value()
        return result
    except Exception as e:
        logger.error(f"query_latest_state error: {e}")
        return {"error": str(e)}


def query_bottle_count() -> List[Dict[str, Any]]:
    """
    GET /bottle-count
    Returns bottleCounter aggregated per minute over the last hour.
    """
    query_api, _ = _get_clients()
    if not query_api:
        return []

    query = f'''
    from(bucket: "{settings.influx_bucket}")
      |> range(start: -1h)
      |> filter(fn: (r) => r._measurement == "system_state")
      |> filter(fn: (r) => r._field == "bottleCounter")
      |> aggregateWindow(every: 1m, fn: last, createEmpty: false)
    '''
    try:
        tables = query_api.query(query, org=settings.influx_org)
        data = []
        for table in tables:
            for record in table.records:
                data.append({
                    "time":  record.get_time().isoformat(),
                    "value": record.get_value(),
                })
        return data
    except Exception as e:
        logger.error(f"query_bottle_count error: {e}")
        return []


def query_history(fields: List[str] = None, minutes: int = 30) -> Dict[str, Any]:
    """
    GET /history
    Returns parallel arrays for charting (timestamps + per-field values).
    """
    query_api, _ = _get_clients()
    if not query_api:
        return {"timestamps": [], "bottleCounter": [], "valveOn": [], "fault": [], "systemRunning": []}

    field_filter = fields or ["bottleCounter", "valveOn", "fault", "systemRunning"]
    filter_str   = " or ".join([f'r._field == "{f}"' for f in field_filter])

    query = f'''
    from(bucket: "{settings.influx_bucket}")
      |> range(start: -{minutes}m)
      |> filter(fn: (r) => r._measurement == "system_state")
      |> filter(fn: (r) => {filter_str})
      |> pivot(rowKey: ["_time"], columnKey: ["_field"], valueColumn: "_value")
      |> sort(columns: ["_time"])
      |> limit(n: 60)
    '''
    try:
        tables = query_api.query(query, org=settings.influx_org)
        ts, bottles, valves, faults, sysrun = [], [], [], [], []
        for table in tables:
            for record in table.records:
                ts.append(record.get_time().isoformat())
                bottles.append(record.values.get("bottleCounter", 0) or 0)
                valves.append(record.values.get("valveOn", 0) or 0)
                faults.append(record.values.get("fault", 0) or 0)
                sysrun.append(record.values.get("systemRunning", 0) or 0)
        return {
            "timestamps":    ts,
            "bottleCounter": bottles,
            "valveOn":       valves,
            "fault":         faults,
            "systemRunning": sysrun,
        }
    except Exception as e:
        logger.error(f"query_history error: {e}")
        return {"timestamps": [], "bottleCounter": [], "valveOn": [], "fault": [], "systemRunning": []}


# ── Writes ───────────────────────────────────────────────────

def write_system_state(data: Dict[str, Any]) -> bool:
    """
    Called by POST /data — writes ESP32 payload to InfluxDB.
    Boolean fields stored as 0/1 integers for Flux compatibility.
    """
    _, write_api = _get_clients()
    if not write_api:
        return False

    bool_fields = [
        "systemRunning", "fault", "emergencyStop", "bottlePresent",
        "bottlePositioned", "fillEnable", "fillingComplete", "runLatch",
        "conveyorMotor", "valveOn", "greenLED", "yellowLED", "redLED", "buzzer",
    ]
    int_fields = ["bottleCounter", "faultCount", "uptime"]

    try:
        p = Point("system_state").tag("device", "esp32")
        for field in bool_fields:
            if field in data and data[field] is not None:
                p = p.field(field, 1 if data[field] else 0)
        for field in int_fields:
            if field in data and data[field] is not None:
                p = p.field(field, int(data[field]))

        write_api.write(
            bucket=settings.influx_bucket,
            org=settings.influx_org,
            record=p,
        )
        return True
    except Exception as e:
        logger.error(f"write_system_state error: {e}")
        return False