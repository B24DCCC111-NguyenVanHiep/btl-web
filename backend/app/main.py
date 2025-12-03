from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Cho phép frontend gọi
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # hoặc ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Hardcode login
FIXED_USERNAME = "admin"
FIXED_PASSWORD = "123456"

@app.post("/auth/login")
async def login(req: Request):
    data = await req.json()  # parse JSON
    username = data.get("username", "")
    password = data.get("password", "")
    print(f"Login attempt: username='{username}', password='{password}'")  # debug

    if username == FIXED_USERNAME and password == FIXED_PASSWORD:
        return {"success": True, "message": "Login thành công"}
    else:
        raise HTTPException(status_code=401, detail="Tên đăng nhập hoặc mật khẩu không đúng")
