# backend/Dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# BUG FIX: Create __init__.py in every package directory.
# Python requires these files to treat directories as importable packages.
# Without them, 'from app.api.routes import router' fails and uvicorn
# reports the misleading "Could not import module app.main" error.
RUN touch app/__init__.py \
          app/api/__init__.py \
          app/core/__init__.py \
          app/schemas/__init__.py \
          app/services/__init__.py

ENV PYTHONPATH=/app

EXPOSE 8000

# FIX: main.py lives at /app/main.py (not /app/app/main.py),
# so the module name is "main:app", not "app.main:app"
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]