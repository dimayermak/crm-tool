from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from .routers import contacts, deals, tasks

app = FastAPI(
    title="CRM Backend API",
    description="Backend API for CRM Tool handling Contacts, Deals, and Tasks.",
    version="0.1.0"
)

# Configure CORS
origins = [
    "http://localhost",
    "http://localhost:3000", # React dev server
    "http://localhost:5173", # Vite dev server
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"message": "Internal Server Error", "details": str(exc)},
    )

# Health Check
@app.get("/health", tags=["health"])
async def health_check():
    return {"status": "ok", "version": "0.1.0"}

# Include Routers
app.include_router(contacts.router)
app.include_router(deals.router)
app.include_router(tasks.router)
