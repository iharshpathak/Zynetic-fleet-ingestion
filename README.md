# Zynetic Fleet Telemetry Ingestion Service

## Overview

This project is a high-scale ingestion and analytics service for a fleet of **Smart Meters** and **Electric Vehicles (EVs)**.  
The system consumes **two independent telemetry streams** arriving every minute from each device and provides real-time and historical analytics.

- **Smart Meters (Grid side)**: Report `kwhConsumedAc` and `voltage`.  
- **EVs (Vehicle side)**: Report `kwhDeliveredDc`, `SoC` (State of Charge), and `batteryTemp`.  

The goal is to track **energy efficiency**, detect anomalies, and provide fast insights for fleet operators.

---

## Architecture & Design Choices

### 1. Ingestion Layer (Polymorphic Streams)

- Single ingestion endpoint handles both **Meter** and **Vehicle** telemetry.  
- Each payload is **validated** for type-specific fields.  
- The ingestion layer **writes data to both live and historical stores** simultaneously.

**Reasoning:**  
This ensures **fast access to current state** while maintaining a **full audit trail** for analytics.

---

### 2. Data Storage Strategy

We separate data into **two layers**:

#### a) Live / Hot Store
- Stores **current status** of vehicles and meters (SoC, last voltage, active charging).  
- **Upserted** per device → O(1) access for dashboards.  
- Optimized for **read-heavy** queries on small tables.

#### b) Historical / Cold Store
- **Append-only** table for all telemetry points.  
- Every minute per device → ~14.4 million records daily for 10,000 devices.  
- Indexed by `(device_id, timestamp)` for **efficient time-range queries**.  
- Supports **analytics and reporting** without scanning entire tables.

---

### 3. Data Correlation Logic

- **Time-based correlation** at 1-minute granularity:
  - Each vehicle reading is correlated with its corresponding meter reading by timestamp.  
- Analytics compute:
  - `Total AC consumed` vs `Total DC delivered`
  - **Efficiency ratio** = `DC / AC`
  - `Average battery temperature`
- This approach avoids complex joins over billions of rows while still delivering accurate insights.

---

### 4. High-Scale Considerations

- With 10,000 devices reporting every minute:
  - **10,000 devices × 2 streams × 60 min × 24 h = 28.8 million records daily**
    - Split into **hot (live) vs cold (historical)** tables reduces query load.  
- **Indexes** on `(device_id, timestamp)` allow time-based aggregation without full table scans.  
- Upsert logic for live tables avoids scanning millions of historical rows to get current status.

---

### 5. Environment & Deployment

- **NestJS (TypeScript)** for backend logic.  
- **PostgreSQL** for persistence.  
- **Docker Compose**:
  - `api` container → NestJS service  
  - `db` container → PostgreSQL database  
- Environment-agnostic configuration via **environment variables**:
  - Docker: `DB_HOST=db`  
  - Cloud IDE / Replit: managed Postgres via secrets  

**Note:** Docker allows reviewers to spin up a fully functional service locally, while the code can also run on cloud DBs without changes.

---

### 6. API Endpoints

1. **POST /v1/ingest**  
   - Handles polymorphic telemetry ingestion (Meter or Vehicle).  
2. **GET /v1/analytics/performance/:vehicleId**  
   - Returns 24-hour summary of energy consumption, efficiency, and battery temperature.

---

### 7. Why This Architecture?

- **Hot vs Cold separation** → handles billions of rows efficiently  
- **Upsert for live state** → instant dashboard updates  
- **Append-only historical** → full audit trail for fleet operators  
- **Time-based correlation** → simple, scalable analytics  
- **Dockerized** → reproducible environment for evaluation and production  

---

### 8. Handling 14.4M+ Records Daily

- Daily ingestion scale: 10,000 devices × 2 streams × 1 reading/min × 24h = 28.8M rows  
- **Historical tables** are append-only and indexed → fast aggregation for analytics  
- **Live tables** maintain current device status → no scanning millions of rows  
- This combination ensures **real-time insights** and **efficient historical reporting**.

---

### 9. Additional Notes

- Designed to be **extensible**:
  - Can add new streams or device types easily.  
  - Analytics can be expanded without schema changes.  
- Code and DB configuration are **environment-agnostic**.

