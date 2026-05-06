from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.auth import routes as auth_routes

app = FastAPI(title="GPS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "GPS API is running"}
