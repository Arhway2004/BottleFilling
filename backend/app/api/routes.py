# app/api/routes.py

from fastapi import APIRouter
from app.services import influx_service

router = APIRouter()


@router.get("/latest")
def get_latest():
    return influx_service.query_latest_state()


@router.get("/bottle-count")
def get_bottle_count():
    return influx_service.query_bottle_count()

@router.get("/hello")
def hello():
    return {"msg": "hello"}