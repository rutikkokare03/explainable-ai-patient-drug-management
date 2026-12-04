# System Architecture — Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         BROWSER (Client)                     │
│   HTML5 + Bootstrap 5 + JS + Chart.js                        │
│   Login | Admin/Doctor/Patient Dashboards | Forms | Reports  │
└───────────────────────────┬───────────────────────────────────┘
                             │  HTTPS (REST calls, JSON)
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                SPRING BOOT BACKEND (Java 17)                 │
│  Controller → Service → Repository → Entity                  │
│  Spring Security (BCrypt, Role-based Auth)                   │
│  DTO layer (never exposes entities directly)                 │
│  WebClient → calls Python AI service                         │
└───────────┬───────────────────────────────┬───────────────────┘
            │ JDBC / JPA (Hibernate)         │ REST (JSON)
            ▼                                 ▼
┌───────────────────────┐        ┌─────────────────────────────┐
│      MySQL 8           │        │   PYTHON AI SERVICE (FastAPI)│
│  users, doctors,        │        │  /predict                    │
│  patients, medicines,   │        │  /explain (SHAP)              │
│  diseases, interactions,│        │  /interaction-check           │
│  recommendations,       │        │  preprocessing.py, model.py,  │
│  prescriptions, vitals, │        │  train.py, predict.py,        │
│  audit_logs             │        │  explain.py, interaction.py   │
└───────────────────────┘        └─────────────────────────────┘
```

Flow: Browser → Spring Boot (business logic, auth, persistence) → Python FastAPI
(ML / SHAP / interaction check) → back to Spring Boot → MySQL → back to Browser.

This diagram will be complemented by a formal ER diagram (`docs/ER-diagram/`) and
data-flow diagram (`docs/DFD/`) in later phases.
