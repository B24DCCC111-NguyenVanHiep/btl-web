from fastapi import APIRouter, HTTPException, Depends, Header
from pydantic import BaseModel
from jose import jwt, JWTError
from ..config import JWT_SECRET

router = APIRouter()

FIXED_USERNAME = "admin"
FIXED_PASSWORD = "123456"

class UserLogin(BaseModel):
    username: str
    password: str

@router.post("/login")
async def login(data: UserLogin):
    if data.username != FIXED_USERNAME or data.password != FIXED_PASSWORD:
        raise HTTPException(status_code=401, detail="Tên đăng nhập hoặc mật khẩu không đúng")
    
    token = jwt.encode({"sub": FIXED_USERNAME}, JWT_SECRET)
    return {"token": token}

def get_current_user(authorization: str = Header(...)):
    try:
        scheme, token = authorization.split()
        if scheme.lower() != "bearer":
            raise HTTPException(status_code=401, detail="Invalid auth scheme")
        payload = jwt.decode(token, JWT_SECRET)
        username = payload.get("sub")
        if username != FIXED_USERNAME:
            raise HTTPException(status_code=401, detail="Invalid token")
        return username
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
