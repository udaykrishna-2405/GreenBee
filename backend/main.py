from middleware.rate_limit import RateLimitMiddleware

app = FastAPI(
    title="GreenBee API",
    description="Backend API for GreenBee EdTech Platform",
    version="1.0.0"
)

app.add_middleware(RateLimitMiddleware)


from database import engine, Base
from routers import auth, game
from models import user # Import to register models

Base.metadata.create_all(bind=engine)

app.include_router(auth.router)
app.include_router(game.router)


# CORS Configuration

origins = [
    "http://localhost:3000",
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to GreenBee API", "status": "operational"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
