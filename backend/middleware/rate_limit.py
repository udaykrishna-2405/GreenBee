from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse
from core.rate_limiter import RateLimiter, RateLimitType
import logging

logger = logging.getLogger("rate_limit")

class RateLimitMiddleware(BaseHTTPMiddleware):
    def __init__(self, app):
        super().__init__(app)
        self.limiter = RateLimiter()

    async def dispatch(self, request: Request, call_next):
        # 1. Identify User / IP
        client_ip = request.client.host
        user_id = request.headers.get("X-User-ID") # In real app, extract from JWT
        
        # 2. Determine Rate Limit Type
        path = request.url.path
        
        if path.startswith("/auth"):
            limit_type = RateLimitType.AUTH
            key = client_ip # Auth limits by IP to prevent bruteforce
        elif path.startswith("/game"):
            limit_type = RateLimitType.GAME
            key = user_id if user_id else client_ip
        else:
            # Default Role-based
            if user_id:
                # TODO: Fetch role from DB/Token. Assuming Student for now.
                limit_type = RateLimitType.STUDENT 
                key = user_id
            else:
                limit_type = RateLimitType.ANONYMOUS
                key = client_ip

        # 3. Check Limit
        try:
            allowed = await self.limiter.check_limit(key, limit_type)
            if not allowed:
                logger.warning(f"Rate limit exceeded for {key} on {path}")
                return JSONResponse(
                    status_code=429,
                    content={"error": "Too Many Requests", "retry_after": "Try again later"}
                )
        except Exception as e:
            # Fail open if Redis is down, but log it
            logger.error(f"Rate limiter error: {e}")

        response = await call_next(request)
        return response
