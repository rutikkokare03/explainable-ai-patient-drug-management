# Explainable AI-Based Patient-Specific Drug and Dosage Management System

Clinical decision-support tool: the doctor always reviews AI output and makes the final decision.

## Architecture

```
frontend (HTML/Bootstrap/JS)  -->  backend (Spring Boot, :8080)  -->  MySQL (drug_dosage_db)
                                         |
                                         +-->  ml-service (FastAPI, :8000)
```

## Folder layout

| Path | Purpose |
|------|---------|
| `backend/` | Spring Boot 3 + Spring Data JPA + Spring Security (REST APIs, business logic) |
| `ml-service/` | FastAPI + scikit-learn + SHAP (risk, dosage support, explainability) |
| `frontend/` | Static Bootstrap pages for each role |

## Run it

1. MySQL: `CREATE DATABASE drug_dosage_db;`
2. Backend (needs Java 17+ and Maven):
   ```
   cd backend
   export DB_USER=root DB_PASSWORD=your_password
   mvn spring-boot:run
   ```
   Test: open http://localhost:8080/api/health -> `{"status":"UP",...}`
3. ML service (Python 3.11+):
   ```
   cd ml-service
   python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000
   ```
   Test: http://localhost:8000/health and http://localhost:8000/docs
4. Frontend: open `frontend/index.html` in a browser. Both badges should turn green.

## Build order (module by module)

1. Project setup and architecture (this commit)
2. Security: login and roles (Admin / Doctor / Nurse / Patient)
3. Patient management
4. Drugs and drug interaction analysis
5. Prescriptions and dosage support (with ML service)
6. Risk prediction, early warning, explainable AI
7. Medical report intelligence
8. Adherence and reminders
9. Beds, ambulances, appointments
10. Doctor dashboard
