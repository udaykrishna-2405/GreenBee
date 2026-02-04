import redis
import time
import os
from enum import Enum

class RateLimitType(Enum):
    ANONYMOUS = "anonymous"
    STUDENT = "student"
    TEACHER = "teacher"
    ADMIN = "admin"
    AUTH = "auth"
    GAME = "game"

class RateLimiter:
    def __init__(self):
        redis_url = os.getenv("REDIS_URL", "redis://localhost:6379/0")
        self.redis = redis.from_url(redis_url, decode_responses=True)
        
        # Rate Limits (Requests / Window in seconds)
        # Format: (Limit, Window Seconds)
        self.limits = {
            RateLimitType.ANONYMOUS: (100, 3600),   # 100/hr
            RateLimitType.STUDENT: (1000, 3600),    # 1000/hr
            RateLimitType.TEACHER: (5000, 3600),    # 5000/hr
            RateLimitType.ADMIN: (10000, 3600),     # 10000/hr
            RateLimitType.AUTH: (5, 60),            # 5/min
            RateLimitType.GAME: (60, 60),           # 60/min
        }

    async def check_limit(self, key: str, limit_type: RateLimitType) -> bool:
        """
        Checks if a request is within the rate limit.
        Returns True if allowed, False if exceeded.
        """
        limit, window = self.limits.get(limit_type, (100, 3600))
        
        # Simple Fixed Window logic: key includes time bucket
        current_window = int(time.time() / window)
        redis_key = f"rl:{key}:{limit_type.value}:{current_window}"
        
        # Increment request count
        current_count = self.redis.incr(redis_key)
        
        # Set expiry if new key
        if current_count == 1:
            self.redis.expire(redis_key, window)
            
        return current_count <= limit

    def get_remaining(self, key: str, limit_type: RateLimitType) -> int:
        limit, window = self.limits.get(limit_type, (100, 3600))
        current_window = int(time.time() / window)
        redis_key = f"rl:{key}:{limit_type.value}:{current_window}"
        current_count = int(self.redis.get(redis_key) or 0)
        return max(0, limit - current_count)
