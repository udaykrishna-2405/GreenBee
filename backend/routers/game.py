from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models.user import User
from middleware.rate_limit import RateLimitMiddleware # Just ensuring imports work
import random

router = APIRouter(prefix="/game", tags=["game"])

class ScoreSubmission(BaseModel):
    score: int

@router.get("/leaderboard")
def get_leaderboard(db: Session = Depends(get_db)):
    # Mock leaderboard for now, or fetch from DB if we had score model
    # Returning top users based on dummy logic
    users = db.query(User).limit(10).all()
    leaderboard = []
    for u in users:
        leaderboard.append({"name": u.full_name, "score": random.randint(1000, 20000)})
    
    # Sort
    leaderboard.sort(key=lambda x: x["score"], reverse=True)
    return leaderboard

@router.post("/score")
def submit_score(submission: ScoreSubmission, db: Session = Depends(get_db)):
    # TODO: Verify user from token (Dependency)
    # Rate limit should handle burst here via middleware on /game path
    return {"status": "score_submitted", "new_score": submission.score}
