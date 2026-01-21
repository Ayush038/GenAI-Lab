from fastapi import FastAPI
from modules.module1.routes import router as module1_router
from modules.module2.routes import router as module2_router
from modules.module3.routes import router as module3_router
from modules.module4.routes import router as module4_router
from modules.module5.routes import router as module5_router
from modules.module6.routes import router as module6_router
from modules.module7.routes import router as module7_router
from modules.module8.routes import router as module8_router
from modules.module5.database import init_rlhf_tables
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
load_dotenv()
import os

app = FastAPI()

FRONTEND_URL = os.getenv("FRONTEND_URL")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(module1_router)
app.include_router(module2_router)
app.include_router(module3_router)
app.include_router(module4_router)
app.include_router(module5_router)
app.include_router(module6_router)
app.include_router(module7_router)
app.include_router(module8_router)
init_rlhf_tables()

@app.get("/")
def root():
    return {"message": "LLM Lab Backend Running"}