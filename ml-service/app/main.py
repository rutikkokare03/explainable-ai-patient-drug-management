from fastapi import FastAPI

app = FastAPI(
    title="Drug & Dosage AI Service",
    description="Risk prediction, dosage decision support and explainability (SHAP).",
    version="0.1.0",
)


@app.get("/health")
def health():
    return {"status": "UP", "service": "ml-service"}
